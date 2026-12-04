"use client";

import { useRef, useState, type DragEvent, type ReactNode } from "react";

import { ImagePlus, Info, Send, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { uploadTuitionBanner } from "@/lib/actions/upload";

import {
  classLevelOptions,
  daysOptions,
  modeOptions,
  subjectOptions,
  timingOptions,
  type TuitionMode,
} from "./tutorData";

export type TuitionFormValues = {
  title: string;
  subject: string;
  classLevel: string;
  mode: TuitionMode | "";
  location: string;
  timing: string;
  daysPerWeek: number;
  fee: string;
  feeType: "fixed" | "negotiable";
  description: string;
  bannerUrl: string;
};

type TuitionFormErrors = Partial<Record<keyof TuitionFormValues, string>>;

type TuitionFormProps = {
  initialValues?: Partial<TuitionFormValues>;
  submitLabel: string;
  onSubmit: (values: TuitionFormValues) => void | Promise<void>;
  onCancel?: () => void;
  /** Extra element rendered next to the action buttons (e.g. plan-limit warning). */
  footerNote?: ReactNode;
  /** Extra element rendered below the form (e.g. admin verification notice). */
  notice?: ReactNode;
};

const emptyValues: TuitionFormValues = {
  title: "",
  subject: "",
  classLevel: "",
  mode: "",
  location: "",
  timing: "",
  daysPerWeek: 0,
  fee: "",
  feeType: "fixed",
  description: "",
  bannerUrl: "",
};

/** Uploads the banner image to ImgBB (via a server action) and returns the hosted URL. */
async function uploadToImgBB(file: File): Promise<string> {
  const result = await uploadTuitionBanner(file);

  if (!result.ok || !result.url) {
    throw new Error(
      result.message ?? "ImgBB upload failed. Please try another image."
    );
  }

  return result.url;
}

function validate(values: TuitionFormValues): TuitionFormErrors {
  const errors: TuitionFormErrors = {};

  if (values.title.trim().length < 8) {
    errors.title = "Title must be at least 8 characters.";
  }

  if (!values.subject) {
    errors.subject = "Please select a subject.";
  }

  if (!values.classLevel) {
    errors.classLevel = "Please select a class / target level.";
  }

  if (!values.mode) {
    errors.mode = "Please choose a tuition mode.";
  }

  if (
    (values.mode === "in-person" || values.mode === "hybrid") &&
    !values.location.trim()
  ) {
    errors.location = "Please specify the location for in-person / hybrid classes.";
  }

  if (!values.daysPerWeek) {
    errors.daysPerWeek = "Please select days per week.";
  }

  const fee = Number(values.fee);
  if (!values.fee.trim() || Number.isNaN(fee) || fee <= 0) {
    errors.fee = "Enter a valid monthly fee (greater than 0).";
  }

  if (values.description.trim().length < 10) {
    errors.description = "Description must be at least 10 characters.";
  }

  return errors;
}

const fieldLabel =
  "mb-1.5 block text-[13px] font-semibold text-[#26334a]";
const fieldInput =
  "h-11 w-full rounded-lg border border-slate-200 bg-[#f6f7fb] px-3.5 text-sm text-[#26334d] outline-none transition-colors placeholder:text-[#9aa3b2] focus:border-[#0b3d2c]/40 focus:bg-white";

function SectionHeading({
  step,
  title,
  tag,
}: {
  step: string;
  title: string;
  tag: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3">
      <span className="flex size-7 items-center justify-center rounded-md bg-[#d9f6eb] text-xs font-bold text-[#075b43]">
        {step}
      </span>
      <h3 className="text-sm font-bold tracking-wide text-[#101a30] uppercase">
        {title}
      </h3>
      <span className="ml-auto hidden rounded-md bg-slate-100 px-2 py-1 text-[9px] font-bold tracking-wider text-slate-500 uppercase sm:block">
        {tag}
      </span>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-red-600">{message}</p>;
}

export function TuitionForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
  footerNote,
  notice,
}: TuitionFormProps) {
  const [values, setValues] = useState<TuitionFormValues>(() => ({
    ...emptyValues,
    ...initialValues,
  }));
  const [errors, setErrors] = useState<TuitionFormErrors>({});
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof TuitionFormValues>(
    key: K,
    value: TuitionFormValues[K]
  ) => {
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const handleFile = async (file: File | undefined | null) => {
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Banner must be 5MB or smaller.");
      return;
    }

    if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) {
      setUploadError("Only PNG, JPG or WEBP images are supported.");
      return;
    }

    setUploadError(null);
    setUploading(true);

    try {
      const url = await uploadToImgBB(file);
      set("bannerUrl", url);
    } catch (error) {
      setUploadError(
        error instanceof Error ? error.message : "ImgBB upload failed."
      );
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    void handleFile(event.dataTransfer.files?.[0]);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  };

  const online = values.mode === "online";
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate>
      {/* 01 — Basic Overview */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5">
        <SectionHeading step="01" title="Basic Overview" tag="Core Parameters" />

        <label className={fieldLabel} htmlFor="tuition-title">
          Tuition Title <span className="text-red-500">*</span>
        </label>
        <input
          id="tuition-title"
          className={fieldInput}
          placeholder="e.g. HSC Higher Math & Physics Intensive Care Batch, 2026"
          value={values.title}
          onChange={(event) => set("title", event.target.value)}
        />
        <p className="mt-1.5 text-xs text-slate-500">
          A clear title helps students discover your faster, well-structured
          sessions.
        </p>
        <FieldError message={errors.title} />

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={fieldLabel} htmlFor="tuition-subject">
              Primary Subject / Field <span className="text-red-500">*</span>
            </label>
            <select
              id="tuition-subject"
              className={fieldInput}
              value={values.subject}
              onChange={(event) => set("subject", event.target.value)}
            >
              <option value="">Select subject</option>
              {subjectOptions.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            <FieldError message={errors.subject} />
          </div>

          <div>
            <label className={fieldLabel} htmlFor="tuition-level">
              Class / Target Level <span className="text-red-500">*</span>
            </label>
            <select
              id="tuition-level"
              className={fieldInput}
              value={values.classLevel}
              onChange={(event) => set("classLevel", event.target.value)}
            >
              <option value="">Select class level</option>
              {classLevelOptions.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
            <FieldError message={errors.classLevel} />
          </div>
        </div>
      </section>

      {/* 02 — Schedule & Delivery Mode */}
      <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5">
        <SectionHeading
          step="02"
          title="Schedule & Delivery Mode"
          tag="Logistics"
        />

        <p className={fieldLabel}>
          Tuition Mode <span className="text-red-500">*</span>
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {modeOptions.map((option) => {
            const selected = values.mode === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => set("mode", option.value)}
                aria-pressed={selected}
                className={cn(
                  "rounded-lg border p-3.5 text-left transition-colors",
                  selected
                    ? "border-[#0b3d2c] bg-[#f0f7f4] ring-1 ring-[#0b3d2c]"
                    : "border-slate-200 bg-[#f6f7fb] hover:border-slate-300"
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-bold text-[#17233d]">
                    {option.label}
                  </span>
                  <span
                    className={cn(
                      "flex size-4 items-center justify-center rounded-full border",
                      selected
                        ? "border-[#0b3d2c] bg-[#0b3d2c]"
                        : "border-slate-300 bg-white"
                    )}
                  >
                    {selected && (
                      <span className="size-1.5 rounded-full bg-white" />
                    )}
                  </span>
                </span>
                <span className="mt-1 block text-[11px] text-slate-500">
                  {option.hint}
                </span>
              </button>
            );
          })}
        </div>
        <FieldError message={errors.mode} />

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={fieldLabel} htmlFor="tuition-location">
              Location / Area{" "}
              {values.mode !== "online" && (
                <span className="text-red-500">*</span>
              )}
            </label>
            <input
              id="tuition-location"
              className={fieldInput}
              placeholder={online ? "Online (optional)" : "e.g. Dhanmondi, Dhaka"}
              value={values.location}
              onChange={(event) => set("location", event.target.value)}
            />
            <FieldError message={errors.location} />
          </div>

          <div>
            <label className={fieldLabel} htmlFor="tuition-timing">
              Preferred Timing / Shift
            </label>
            <select
              id="tuition-timing"
              className={fieldInput}
              value={values.timing}
              onChange={(event) => set("timing", event.target.value)}
            >
              <option value="">Select timing (optional)</option>
              {timingOptions.map((timing) => (
                <option key={timing} value={timing}>
                  {timing}
                </option>
              ))}
            </select>
          </div>
        </div>
        <p className="mt-1.5 text-xs text-slate-500">
          For online classes, specify &quot;Online&quot; or leave blank.
        </p>

        <p className={cn(fieldLabel, "mt-4")}>
          Days per Week <span className="text-red-500">*</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {daysOptions.map((days) => {
            const selected = values.daysPerWeek === days;

            return (
              <button
                key={days}
                type="button"
                onClick={() => set("daysPerWeek", days)}
                aria-pressed={selected}
                className={cn(
                  "rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors",
                  selected
                    ? "border-[#0b3d2c] bg-[#0b3d2c] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                {days} Days/week
              </button>
            );
          })}
        </div>
        <FieldError message={errors.daysPerWeek} />
      </section>

      {/* 03 — Remuneration & Capacity */}
      <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5">
        <SectionHeading
          step="03"
          title="Remuneration & Capacity"
          tag="Financial & Class Structure"
        />

        <label className={fieldLabel} htmlFor="tuition-fee">
          Monthly Remuneration (BDT) <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm font-bold text-slate-500">
            ৳
          </span>
          <input
            id="tuition-fee"
            type="number"
            min={1}
            className={cn(fieldInput, "pl-8")}
            placeholder="5000"
            value={values.fee}
            onChange={(event) => set("fee", event.target.value)}
          />
        </div>
        <FieldError message={errors.fee} />

        <div className="mt-4 flex flex-wrap gap-4">
          {(
            [
              { value: "fixed", label: "Fixed Fee" },
              { value: "negotiable", label: "Negotiable" },
            ] as const
          ).map((option) => {
            const selected = values.feeType === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => set("feeType", option.value)}
                aria-pressed={selected}
                className="flex items-center gap-2 text-[13px] font-medium text-[#26334a]"
              >
                <span
                  className={cn(
                    "flex size-4 items-center justify-center rounded-full border",
                    selected
                      ? "border-[#0b3d2c] bg-[#0b3d2c]"
                      : "border-slate-300 bg-white"
                  )}
                >
                  {selected && (
                    <span className="size-1.5 rounded-full bg-white" />
                  )}
                </span>
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 04 — Syllabus & Tuition Highlights */}
      <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5">
        <SectionHeading
          step="04"
          title="Syllabus & Tuition Highlights"
          tag="Value Proposition"
        />

        <label className={fieldLabel} htmlFor="tuition-description">
          Description &amp; Teaching Plan <span className="text-red-500">*</span>
        </label>
        <textarea
          id="tuition-description"
          rows={5}
          className={cn(fieldInput, "h-auto resize-y py-3 leading-relaxed")}
          placeholder={
            "• Syllabus coverage & chapter plan\n• Teaching methodology and materials\n• Tests, exams and parent reporting"
          }
          value={values.description}
          onChange={(event) => set("description", event.target.value)}
        />
        <FieldError message={errors.description} />
      </section>

      {/* Banner Image Upload (ImgBB) */}
      <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5">
        <div className="mb-4 flex items-center gap-3 border-b border-slate-100 pb-3">
          <span className="flex size-7 items-center justify-center rounded-md bg-[#e7f0ff] text-xs font-bold text-[#2563eb]">
            <ImagePlus className="size-4" />
          </span>
          <h3 className="text-sm font-bold tracking-wide text-[#101a30] uppercase">
            Banner Image Upload
          </h3>
          <span className="ml-auto rounded-md bg-[#d9f6eb] px-2 py-1 text-[9px] font-bold tracking-wider text-[#075b43] uppercase">
            ImgBB API Integrated
          </span>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(event) => {
            void handleFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />

        {values.bannerUrl ? (
          <div className="relative overflow-hidden rounded-lg border border-slate-200">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={values.bannerUrl}
              alt="Tuition banner preview"
              className="h-40 w-full object-cover"
            />
            <button
              type="button"
              onClick={() => set("bannerUrl", "")}
              className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-md bg-black/60 text-white transition-colors hover:bg-black"
              aria-label="Remove banner"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : (
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-8 text-center transition-colors",
              dragging
                ? "border-[#0b3d2c] bg-[#f0f7f4]"
                : "border-slate-300 bg-[#f6f7fb] hover:border-slate-400"
            )}
          >
            <ImagePlus className="size-7 text-slate-400" />
            <p className="mt-2 text-sm font-semibold text-[#26334a]">
              Drag &amp; Drop or Browse Tuition Banner
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Recommended size: 1200 × 400 px. Supports PNG, JPG up to 5MB.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-[#d9f6eb] px-3 py-1.5 text-[11px] font-bold text-[#075b43]">
              {uploading ? "Uploading to ImgBB…" : "Upload ImgBB Cloud Sync"}
            </span>
          </div>
        )}

        {uploadError && (
          <p className="mt-2 text-xs font-medium text-red-600">{uploadError}</p>
        )}
      </section>

      {notice && <div className="mt-5">{notice}</div>}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-11 items-center rounded-lg border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-50"
          >
            Cancel
          </button>
        )}

        <button
          type="submit"
          disabled={uploading || submitting}
          className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0b3d2c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send className="size-4" />
          {submitting ? "Submitting..." : submitLabel}
        </button>

        {hasErrors && (
          <span className="text-xs font-semibold text-red-600">
            Please complete all required fields highlighted above.
          </span>
        )}

        {footerNote}
      </div>
    </form>
  );
}

/** Admin verification notice shown under the post-tuition form. */
export function AdminVerificationNotice() {
  return (
    <div className="flex gap-3 rounded-lg border border-slate-200 bg-[#f8f9fc] p-4">
      <Info className="mt-0.5 size-4 shrink-0 text-slate-500" />
      <div className="text-xs leading-relaxed text-slate-600">
        <span className="font-bold text-[#26334a]">
          Admin Verification Notice
        </span>
        <p className="mt-1">
          Newly submitted tuitions will be assigned approval status{" "}
          <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-[11px] font-semibold text-[#17233d]">
            &apos;pending&apos;
          </code>
          . Mentor listings require 24-48 hours manual verification (location
          validity, educational credentials) before becoming publicly available
          in the student mentor directory.
        </p>
      </div>
    </div>
  );
}