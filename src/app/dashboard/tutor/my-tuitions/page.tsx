"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Clock3,
  FileText,
  Plus,
  Pencil,
  Trash2,
  Users,
  XCircle,
  Zap,
} from "lucide-react";

import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import { TuitionForm } from "@/app/components/TuitionForm";
import { useTutorStore } from "@/app/components/TutorStore";
import {
  FREE_PLAN_POST_LIMIT,
  type TuitionPost,
} from "@/app/components/tutorData";
import { cn } from "@/lib/utils";

const statusPill: Record<
  TuitionPost["approvalStatus"],
  { label: string; className: string }
> = {
  approved: { label: "Live", className: "bg-[#d9f6eb] text-[#075b43]" },
  pending: { label: "In Review", className: "bg-[#fff1dd] text-[#b45309]" },
  rejected: { label: "Rejected", className: "bg-[#ffe4e6] text-[#be123c]" },
};

export default function MyTuitionsPage() {
  const {
    plan,
    tuitions,
    applicants,
    updateTuition,
    deleteTuition,
    toggleTuition,
  } = useTutorStore();

  const [editing, setEditing] = useState<TuitionPost | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const total = tuitions.length;
  const approvedActive = tuitions.filter(
    (tuition) => tuition.approvalStatus === "approved" && tuition.active
  ).length;
  const underReview = tuitions.filter(
    (tuition) => tuition.approvalStatus === "pending"
  ).length;
  const closed = tuitions.filter((tuition) => !tuition.active).length;

  // Auto-dismiss the delete confirm state so the row reverts to the trash icon.
  useEffect(() => {
    if (!confirmDeleteId) return;
    const timer = setTimeout(() => setConfirmDeleteId(null), 4000);
    return () => clearTimeout(timer);
  }, [confirmDeleteId]);

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
          My Tuitions
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
          Manage tutor moderation status, update details, or toggle real-time
          availability for your tuition listings.
        </p>
      </div>

      {/* Stats Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Total Listings"
          value={total}
          sub="All lifetime posts"
          icon={<FileText className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />

        <DashboardStatCard
          label="Approved & Active"
          value={approvedActive}
          sub="Linked to students"
          icon={<CheckCircle2 className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Under Review"
          value={underReview}
          sub={underReview > 0 ? "Remaining: 24h" : "Nothing in queue"}
          icon={<Clock3 className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          label="Closed / Needs Action"
          value={closed}
          sub={closed > 0 ? "Tutor closed or rejected" : "All posts open"}
          icon={<XCircle className="size-5 text-[#e11d48]" />}
          iconClassName="bg-[#ffe4e6]"
        />
      </section>

      {/* Posting Quota banner */}
      <div className="mt-6 flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex min-w-0 items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#0b3d2c]">
            <Zap className="size-5 text-[#7be0b8]" />
          </span>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-bold text-[#101a30]">
                {plan === "pro"
                  ? "Posting Quota: Unlimited Slots"
                  : "Posting Quota: Limited Active Slots"}
              </p>
              <span className="rounded-full bg-[#d9f6eb] px-2 py-0.5 text-[10px] font-bold text-[#075b43]">
                {plan.toUpperCase()} PLAN
              </span>
            </div>

            <p className="mt-1 text-xs text-slate-500">
              {plan === "pro"
                ? "Create as many tuition posts as you need — no caps."
                : `You've used ${Math.min(
                    total,
                    FREE_PLAN_POST_LIMIT
                  )} of ${FREE_PLAN_POST_LIMIT} posts on the Free plan.`}
            </p>
          </div>
        </div>

        <Link
          href="/dashboard/tutor/post-tuition"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0b3d2c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440]"
        >
          <Plus className="size-4" />
          Create Tuition
        </Link>
      </div>

      {/* Recent Tuition Posts */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-[#101a30] sm:text-xl">
              Recent Tuition Posts
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track moderation status, applicants count, and listing visibility.
            </p>
          </div>

          <span className="text-xs font-medium text-slate-500">
            View All ({total})
          </span>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="bg-[#f8f9fc]">
                  <th className="w-[34%] min-w-[240px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Tuition Title &amp; Subject
                  </th>
                  <th className="w-[110px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Monthly Fee
                  </th>
                  <th className="w-[110px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Applicants
                  </th>
                  <th className="w-[120px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Status
                  </th>
                  <th className="w-[90px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Active
                  </th>
                  <th className="w-[140px] px-4 py-3 text-right text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                <AnimatePresence initial={false}>
                  {tuitions.map((tuition) => {
                    const applicantCount = applicants.filter(
                      (applicant) => applicant.tuitionId === tuition.id
                    ).length;
                    const pill = tuition.active
                      ? statusPill[tuition.approvalStatus]
                      : { label: "Closed", className: "bg-slate-100 text-slate-500" };
                    const isConfirming = confirmDeleteId === tuition.id;

                    return (
                      <motion.tr
                        key={tuition.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                        className="border-t border-slate-100 align-top transition-colors hover:bg-slate-50/70"
                      >
                        {/* Title & Subject */}
                        <td className="px-4 py-4">
                          <p className="text-sm font-bold leading-snug text-[#17233d]">
                            {tuition.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {tuition.classLevel} • {tuition.subject}
                          </p>
                        </td>

                        {/* Monthly Fee */}
                        <td className="px-4 py-4">
                          <p className="text-sm font-bold text-[#17233d]">
                            ৳ {tuition.fee.toLocaleString("en-US")}
                          </p>
                        </td>

                        {/* Applicants */}
                        <td className="px-4 py-4">
                          <Link
                            href="/dashboard/tutor/applicants"
                            className="inline-flex items-center gap-1 rounded-md bg-[#e7f0ff] px-2 py-1 text-xs font-bold text-[#2563eb] transition-colors hover:bg-[#dbe7ff]"
                          >
                            <Users className="size-3.5" />
                            {applicantCount}
                          </Link>
                        </td>

                        {/* Status */}
                        <td className="px-4 py-4">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold",
                              pill.className
                            )}
                          >
                            {pill.label}
                          </span>
                        </td>

                        {/* Active toggle */}
                        <td className="px-4 py-4">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={tuition.active}
                            aria-label={`Toggle ${tuition.title}`}
                            onClick={() => toggleTuition(tuition.id)}
                            className={cn(
                              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                              tuition.active ? "bg-[#0f7a5f]" : "bg-slate-300"
                            )}
                          >
                            <span
                              className={cn(
                                "inline-block size-5 transform rounded-full bg-white shadow transition-transform",
                                tuition.active ? "translate-x-5.5" : "translate-x-0.5"
                              )}
                            />
                          </button>
                        </td>

                        {/* Actions */}
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              type="button"
                              aria-label={`Edit ${tuition.title}`}
                              onClick={() => setEditing(tuition)}
                              className="flex size-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-[#0b3d2c]/30 hover:text-[#0b3d2c]"
                            >
                              <Pencil className="size-3.5" />
                            </button>

                            {isConfirming ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setConfirmDeleteId(null);
                                  deleteTuition(tuition.id);
                                }}
                                className="rounded-md bg-red-600 px-2.5 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-red-700"
                              >
                                Confirm
                              </button>
                            ) : (
                              <button
                                type="button"
                                aria-label={`Delete ${tuition.title}`}
                                onClick={() => setConfirmDeleteId(tuition.id)}
                                className="flex size-8 items-center justify-center rounded-md border border-red-200 text-red-500 transition-colors hover:bg-red-50"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
            Showing {total} tuition post{total === 1 ? "" : "s"}
          </div>
        </div>
      </section>

      {/* Edit modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4 sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Edit tuition"
          onClick={() => setEditing(null)}
        >
          <div
            className="my-6 w-full max-w-2xl rounded-xl bg-white p-5 shadow-xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#101a30]">
                  Edit Tuition
                </h2>
                <p className="text-xs text-slate-500">
                  Updates are re-checked by admin moderation when details change.
                </p>
              </div>

              <button
                type="button"
                aria-label="Close"
                onClick={() => setEditing(null)}
                className="flex size-8 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <TuitionForm
              submitLabel="Save Changes"
              initialValues={{
                title: editing.title,
                subject: editing.subject,
                classLevel: editing.classLevel,
                mode: editing.mode,
                location: editing.location,
                timing: editing.timing,
                daysPerWeek: editing.daysPerWeek,
                fee: String(editing.fee),
                feeType: editing.feeType,
                description: editing.description,
                bannerUrl: editing.bannerUrl ?? "",
              }}
              onCancel={() => setEditing(null)}
              onSubmit={(values) => {
                updateTuition(editing.id, {
                  title: values.title.trim(),
                  subject: values.subject,
                  classLevel: values.classLevel,
                  mode: values.mode as TuitionPost["mode"],
                  location: values.location.trim(),
                  timing: values.timing,
                  daysPerWeek: Number(values.daysPerWeek),
                  fee: Number(values.fee),
                  feeType: values.feeType,
                  description: values.description.trim(),
                  bannerUrl: values.bannerUrl || undefined,
                });
                setEditing(null);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}