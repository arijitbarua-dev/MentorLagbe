"use client";

import Link from "next/link";

import {
  BookOpen,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Infinity as InfinityIcon,
  Mail,
  MapPin,
  Pencil,
  School,
  Search,
} from "lucide-react";

import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import { useTutorStore } from "@/app/components/TutorStore";
import { FREE_PLAN_POST_LIMIT } from "@/app/components/tutorData";
import { authClient } from "@/lib/auth-client";

const modeLabels: Record<string, string> = {
  "in-person": "In-Person",
  online: "Online Live",
  hybrid: "Hybrid Mode",
};

export default function TutorDashboard() {
  const { tuitions, applicants, plan } = useTutorStore();
  const { data: session } = authClient.useSession();
  const user = session?.user as
    | {
        name?: string;
        email?: string;
        image?: string;
        academicLevel?: string;
        school?: string;
      }
    | undefined;

  const displayName = user?.name || "Tutor";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "T";

  const total = tuitions.length;
  const approved = tuitions.filter(
    (tuition) => tuition.approvalStatus === "approved"
  ).length;
  const pending = tuitions.filter(
    (tuition) => tuition.approvalStatus === "pending"
  ).length;
  const pendingApplicants = applicants.filter(
    (applicant) => applicant.status === "pending"
  ).length;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Profile Hero Card */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0b3d2c] to-[#155843] p-5 shadow-[0_8px_24px_rgba(11,61,44,0.18)] sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          {/* Identity */}
          <div className="flex min-w-0 items-start gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white text-xl font-bold text-[#0b3d2c]">
              {user?.image ? (
                <img
                  src={user.image}
                  alt={displayName}
                  className="size-full object-cover"
                />
              ) : (
                initials
              )}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-white sm:text-2xl">
                  {displayName}
                </h1>

                <span className="rounded-md bg-[#d9f6eb] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#075b43]">
                  {plan.toUpperCase()} PLAN
                </span>
              </div>

              {(user?.academicLevel || user?.school) && (
                <p className="mt-1.5 flex flex-wrap items-center gap-3 text-[13px] text-[#b5e6d0]">
                  {user.academicLevel && (
                    <span className="flex items-center gap-1.5">
                      <GraduationCap className="size-3.5 shrink-0" />
                      {user.academicLevel}
                    </span>
                  )}
                  {user.school && (
                    <span className="flex items-center gap-1.5">
                      <School className="size-3.5 shrink-0" />
                      {user.school}
                    </span>
                  )}
                </p>
              )}

              {user?.email && (
                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#cde9dd]">
                  <span className="flex items-center gap-1.5 break-all">
                    <Mail className="size-3.5 shrink-0" />
                    {user.email}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/dashboard/tutor/post-tuition"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-[#0b3d2c] transition-colors hover:bg-[#eef7f3]"
            >
              <Search className="size-4" />
              Find Tuitions
            </Link>

            <Link
              href="/profile"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/40 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Pencil className="size-4" />
              Edit Profile
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Total Listings"
          value={total}
          sub={
            <span>
              <span className="font-medium text-[#0f7a5f]">
                +{approved} approved
              </span>{" "}
              • Lifetime: {total}
            </span>
          }
          icon={<BookOpen className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />

        <DashboardStatCard
          label="Approved & Active"
          value={`${approved} / ${total}`}
          sub={
            pending > 0 ? (
              <span className="font-semibold text-[#d97706]">
                {pending} Pending Approval
              </span>
            ) : (
              <span className="font-medium text-[#0f7a5f]">
                All listings approved
              </span>
            )
          }
          icon={<CheckCircle2 className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Total Applicants"
          value={applicants.length}
          sub={
            <span>
              <span className="font-medium text-[#0f7a5f]">
                +{pendingApplicants} new
              </span>{" "}
              • across {total} listings
            </span>
          }
          icon={<Clock3 className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          label="Current Plan"
          value={plan === "pro" ? "Pro Plan" : "Free Plan"}
          badge={
            <span className="rounded-full bg-[#d9f6eb] px-2 py-0.5 text-[10px] font-bold text-[#075b43]">
              ACTIVE
            </span>
          }
          sub={
            plan === "pro" ? (
              <span className="inline-flex items-center gap-1 font-semibold text-[#7c3aed]">
                <InfinityIcon className="size-3.5" />
                Unlimited Tuition Posts
              </span>
            ) : (
              <span className="font-semibold text-[#7c3aed]">
                Max {FREE_PLAN_POST_LIMIT} Tuition Posts
              </span>
            )
          }
          icon={<InfinityIcon className="size-5 text-[#7c3aed]" />}
          iconClassName="bg-[#efe7ff]"
        />
      </section>

      {/* Tuition Batch Details */}
      <section className="mt-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#101a30] sm:text-2xl">
              Tuition Batch Details
            </h2>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-500">
              Live overview of your posted tuition batches, subjects and monthly
              rate structure.
            </p>
          </div>

          <Link
            href="/dashboard/tutor/my-tuitions"
            className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-[#0b3d2c] transition-colors hover:bg-slate-50"
          >
            Manage Tuitions
          </Link>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="bg-[#f8f9fc]">
                  <th className="w-[46%] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Tuition Batch Details
                  </th>
                  <th className="w-[27%] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Subject &amp; Level
                  </th>
                  <th className="px-4 py-3 text-right text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                    Rate / Fee
                  </th>
                </tr>
              </thead>

              <tbody>
                {tuitions.map((tuition) => (
                  <tr
                    key={tuition.id}
                    className="border-t border-slate-100 align-top transition-colors hover:bg-slate-50/70"
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#eef1ff]">
                          <BookOpen className="size-4 text-[#4a5bb8]" />
                        </span>

                        <div className="min-w-0">
                          <p className="text-sm font-bold leading-snug text-[#17233d]">
                            {tuition.title}
                          </p>

                          <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <MapPin className="size-3.5 shrink-0" />
                              {tuition.location || "Online (Zoom)"}
                            </span>
                          </p>

                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <Clock3 className="size-3.5 shrink-0" />
                            {tuition.daysPerWeek} Days/week (
                            {modeLabels[tuition.mode]})
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <p className="text-sm font-bold text-[#17233d]">
                        {tuition.subject}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {tuition.classLevel}
                      </p>
                    </td>

                    <td className="px-4 py-4 text-right">
                      <p className="text-sm font-bold text-[#17233d]">
                        ৳ {tuition.fee.toLocaleString("en-US")}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        /month ({tuition.feeType === "fixed" ? "Fixed" : "Negotiable"})
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
            <p className="text-xs text-slate-500">
              Showing 1 to {total} of {total} tuition listings
            </p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled
                aria-label="Previous page"
                className="flex size-7 items-center justify-center rounded-md border border-slate-200 text-slate-400 disabled:opacity-60"
              >
                ‹
              </button>
              <span className="flex size-7 items-center justify-center rounded-md bg-[#0b3d2c] text-xs font-bold text-white">
                1
              </span>
              <button
                type="button"
                disabled
                aria-label="Next page"
                className="flex size-7 items-center justify-center rounded-md border border-slate-200 text-slate-400 disabled:opacity-60"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
