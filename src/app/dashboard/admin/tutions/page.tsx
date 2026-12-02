"use client";

import { useMemo, useState } from "react";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpDown,
  CheckCircle2,
  CircleCheck,
  Clock3,
  FileText,
  MapPin,
  Search,
  XCircle,
} from "lucide-react";

import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import { useAdminStore } from "@/app/components/AdminStore";
import type {
  AdminTuition,
  TuitionApprovalStatus,
} from "@/app/components/adminData";
import { cn } from "@/lib/utils";

type StatusChip = "all" | TuitionApprovalStatus;
type SortKey = "newest" | "oldest" | "fee";

const statusPill: Record<
  TuitionApprovalStatus,
  { label: string; className: string }
> = {
  pending: { label: "Pending", className: "bg-[#fff1dd] text-[#b45309]" },
  approved: { label: "Approved", className: "bg-[#d9f6eb] text-[#075b43]" },
  rejected: { label: "Rejected", className: "bg-[#ffe4e6] text-[#be123c]" },
};

const modeLabels: Record<string, string> = {
  "in-person": "In-Person",
  online: "Online Live",
  hybrid: "Hybrid Mode",
};

export default function AdminTutionsPage() {
  const { tuitions, stats, setTuitionStatus } = useAdminStore();

  const [query, setQuery] = useState("");
  const [statusChip, setStatusChip] = useState<StatusChip>("all");
  const [sort, setSort] = useState<SortKey>("newest");

  const counts = useMemo(
    () => ({
      all: tuitions.length,
      pending: tuitions.filter((t) => t.approvalStatus === "pending").length,
      approved: tuitions.filter((t) => t.approvalStatus === "approved").length,
      rejected: tuitions.filter((t) => t.approvalStatus === "rejected").length,
    }),
    [tuitions]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const list = tuitions.filter((tuition) => {
      if (statusChip !== "all" && tuition.approvalStatus !== statusChip) {
        return false;
      }
      if (
        needle &&
        !tuition.title.toLowerCase().includes(needle) &&
        !tuition.subject.toLowerCase().includes(needle) &&
        !tuition.tutorName.toLowerCase().includes(needle) &&
        !tuition.tutorEmail.toLowerCase().includes(needle)
      ) {
        return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sort === "newest") return b.sortKey - a.sortKey;
      if (sort === "oldest") return a.sortKey - b.sortKey;
      return b.fee - a.fee;
    });
  }, [tuitions, statusChip, query, sort]);

  const chips: { key: StatusChip; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "pending", label: "Pending", count: counts.pending },
    { key: "approved", label: "Approved", count: counts.approved },
    { key: "rejected", label: "Rejected", count: counts.rejected },
  ];

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
          Admin Tuition Approval Flow
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
          All tuition posts submitted by tutors — approve or reject any listing.
        </p>
      </div>

      {/* Stats Cards (live buckets) */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Pending Review"
          value={stats.pendingTuitions}
          sub={stats.pendingTuitions > 0 ? "Avg. review 24h" : "Queue is clear"}
          icon={<Clock3 className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          label="Approved Listings"
          value={stats.approvedTuitions.toLocaleString("en-US")}
          sub="Live in mentor directory"
          icon={<CheckCircle2 className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Rejected Listings"
          value={stats.rejectedTuitions}
          sub="Policy / credential violations"
          icon={<XCircle className="size-5 text-[#e11d48]" />}
          iconClassName="bg-[#ffe4e6]"
        />

        <DashboardStatCard
          label="Total Tuition Posts"
          value={stats.totalTuitions.toLocaleString("en-US")}
          sub="All-time submissions"
          icon={<FileText className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />
      </section>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search title, subject, or tutor..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-4 pl-9 text-sm text-[#26334a] outline-none transition-colors placeholder:text-[#8993a5] focus:border-[#0b3d2c]/40"
          />
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {chips.map((chip) => {
            const active = statusChip === chip.key;

            return (
              <button
                key={chip.key}
                type="button"
                onClick={() => setStatusChip(chip.key)}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#0b3d2c] bg-[#0b3d2c] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                {chip.label}{" "}
                <span className={active ? "text-white/70" : "text-slate-400"}>
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <ArrowUpDown className="size-4 shrink-0" />
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-[#26334a] outline-none transition-colors focus:border-[#0b3d2c]/40"
            aria-label="Sort tuition posts"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="fee">Fee: High to Low</option>
          </select>
        </label>
      </div>

      {/* Moderation cards */}
      <div className="mt-5 flex flex-col gap-4">
        <AnimatePresence initial={false}>
          {filtered.map((tuition: AdminTuition) => {
            const pill = statusPill[tuition.approvalStatus];

            return (
              <motion.article
                key={tuition.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#eef1ff]">
                    <FileText className="size-5 text-[#4a5bb8]" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[15px] font-bold leading-snug text-[#17233d]">
                        {tuition.title}
                      </h2>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                          pill.className
                        )}
                      >
                        {pill.label}
                      </span>
                    </div>

                    <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="font-semibold text-[#26334a]">
                        {tuition.subject}
                      </span>
                      <span>{tuition.classLevel}</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3.5 shrink-0" />
                        {modeLabels[tuition.mode]}
                        {tuition.location ? ` • ${tuition.location}` : ""}
                      </span>
                      <span>{tuition.daysPerWeek} Days/week</span>
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      <span className="font-semibold text-[#26334a]">
                        {tuition.tutorName}
                      </span>{" "}
                      • {tuition.tutorEmail}
                    </p>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-[#17233d]">
                      ৳ {tuition.fee.toLocaleString("en-US")}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500">/month</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      {tuition.submittedAgo}
                    </p>
                  </div>
                </div>

                {/* Violation note (rejected listings) */}
                {tuition.violationNote && (
                  <div className="mt-3 flex gap-2.5 rounded-lg border border-red-100 bg-red-50 p-3">
                    <XCircle className="mt-0.5 size-4 shrink-0 text-red-500" />
                    <div className="text-xs leading-relaxed text-red-700">
                      <span className="font-bold">Rejection reason</span>
                      <p className="mt-0.5">{tuition.violationNote}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                  <p className="text-[11px] text-slate-400">
                    Submitted {tuition.submittedOn}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {tuition.approvalStatus !== "approved" && (
                      <button
                        type="button"
                        onClick={() => setTuitionStatus(tuition.id, "approved")}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0b3d2c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440]"
                      >
                        <CheckCircle2 className="size-4" />
                        Approve
                      </button>
                    )}

                    {tuition.approvalStatus !== "rejected" && (
                      <button
                        type="button"
                        onClick={() => setTuitionStatus(tuition.id, "rejected")}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-200 px-4 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50"
                      >
                        <XCircle className="size-4" />
                        Reject
                      </button>
                    )}

                    {tuition.approvalStatus === "approved" && (
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f7a5f]">
                        <CircleCheck className="size-4" />
                        Live in directory
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-600">
              No tuition posts found.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try a different search term or clear the active status filter.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Showing {filtered.length} of {tuitions.length} loaded posts •{" "}
          {stats.totalTuitions.toLocaleString("en-US")} platform-wide
        </p>

        <p className="text-[11px] font-semibold text-[#0f7a5f]">
          Decisions update Overview stats instantly
        </p>
      </div>
    </div>
  );
}