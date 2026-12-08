"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Monitor,
  Star,
} from "lucide-react";

import { startTuitionCheckout } from "@/lib/actions/payment";
import type { TuitionBatch } from "@/lib/tuitions-data";

type TuitionCardProps = {
  tuition: TuitionBatch;
};

export function TuitionCard({ tuition }: TuitionCardProps) {
  const router = useRouter();
  const [redirecting, setRedirecting] = useState(false);
  const [applyError, setApplyError] = useState<string | null>(null);
  const ModeIcon = tuition.mode === "In-Person" ? MapPin : Monitor;

  async function handleApplyNow() {
    if (redirecting) return;
    setApplyError(null);
    setRedirecting(true);
    try {
      const result = await startTuitionCheckout({
        tuitionId: tuition.id,
        tuitionTitle: tuition.title,
        monthlyFee: tuition.fee,
      });

      if (result.ok && result.url) {
        window.location.href = result.url;
        return; // Keep the button in its redirecting state while Stripe loads.
      }
      if (result.signIn) {
        router.push("/sign-in");
        return;
      }
      setApplyError(result.message ?? "Could not start checkout.");
      setRedirecting(false);
    } catch {
      setApplyError("Something went wrong. Please try again.");
      setRedirecting(false);
    }
  }

  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#e5e9f2] bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.03)] transition-all duration-200 hover:border-[#cbd5e1] hover:shadow-[0_8px_24px_rgba(16,24,40,0.06)]">
      {/* Top Status & Category Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#dff5eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#0c5c43]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Admin Approved
        </span>

        <span className="rounded-full bg-[#eef2f6] px-2.5 py-0.5 text-[11px] font-medium text-[#475467]">
          {tuition.category}
        </span>
      </div>

      {/* Title */}
      <h2 className="mt-3.5 line-clamp-2 min-h-[48px] text-[17px] font-bold leading-snug text-[#101828]">
        <Link
          href={`/tutions/${tuition.id}`}
          className="transition-colors hover:text-[#0f3d2e]"
        >
          {tuition.title}
        </Link>
      </h2>

      {/* Tutor Summary Box */}
      <div className="mt-3.5 flex items-center justify-between gap-2.5 rounded-xl bg-[#f4f6fa] p-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#0f3d2e] text-xs font-bold text-white">
            {tuition.tutor.image ? (
              <img
                src={tuition.tutor.image}
                alt={tuition.tutor.name}
                className="h-full w-full object-cover"
              />
            ) : (
              tuition.tutor.initials
            )}
          </span>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <p className="truncate text-xs font-bold text-[#101828]">
                {tuition.tutor.name}
              </p>
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-[#0c5c43]" />
            </div>
            <p className="truncate text-[11px] text-[#667085]">
              {tuition.tutor.qualification}
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#e5e9f2] bg-white px-2 py-1 text-[11px] font-semibold text-[#101828]">
          <Star className="h-3 w-3 fill-[#f59e0b] text-[#f59e0b]" />
          {tuition.tutor.rating.toFixed(1)}
          <span className="font-normal text-[#667085]">
            ({tuition.tutor.reviewsCount})
          </span>
        </span>
      </div>

      {/* Mode & Schedule */}
      <div className="mt-3.5 space-y-2 text-xs text-[#475467]">
        <p className="flex items-center gap-2 truncate">
          <ModeIcon className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
          <span className="truncate">
            <strong className="font-semibold text-[#344054]">Mode:</strong>{" "}
            {tuition.modeDetail}
          </span>
        </p>

        <p className="flex items-center gap-2 truncate">
          <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#667085]" />
          <span className="truncate">{tuition.schedule}</span>
        </p>
      </div>

      {/* Syllabus Highlights */}
      <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-[#475467]">
        <strong className="font-semibold text-[#101828]">
          Syllabus Highlights:
        </strong>{" "}
        {tuition.syllabusSummary}
      </p>

      {/* Fee + Actions Footer */}
      <div className="mt-auto pt-4">
        <div className="flex items-end justify-between gap-2 border-t border-[#eef2f6] pt-3.5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
              Tuition Fee
            </p>
            <p className="mt-0.5 text-xl font-bold leading-none text-[#101828]">
              &#2547; {tuition.fee.toLocaleString()}
              <span className="ml-1 text-xs font-medium text-[#667085]">
                / month
              </span>
            </p>
          </div>

          <span className="rounded-md border border-[#e5e9f2] bg-[#f8fafc] px-2 py-0.5 text-[10px] font-semibold text-[#475467]">
            {tuition.feeType}
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <Link
            href={`/tutions/${tuition.id}`}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#d0d5dd] bg-white px-3 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#f8fafc]"
          >
            {tuition.ctaLabel}
          </Link>

          <button
            type="button"
            onClick={handleApplyNow}
            disabled={redirecting}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#0f3d2e] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#0b2f23] disabled:cursor-wait disabled:opacity-70"
          >
            {redirecting ? (
              "Redirecting..."
            ) : (
              <>
                Apply Now
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>

        {applyError && (
          <p className="mt-2 text-[11px] font-medium leading-snug text-red-600">
            {applyError}
          </p>
        )}
      </div>
    </article>
  );
}