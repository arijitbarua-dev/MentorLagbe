"use client";

import { useMemo, useState } from "react";

import { AnimatePresence, motion } from "motion/react";
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Mail,
  MapPin,
  Phone,
  Search,
  UserCheck,
} from "lucide-react";

import { useTutorStore } from "@/app/components/TutorStore";
import type {
  ApplicantStatus,
  TutorApplicant,
} from "@/app/components/tutorData";
import { cn } from "@/lib/utils";

const PER_PAGE = 8;

const statusStyles: Record<
  ApplicantStatus,
  { label: string; className: string }
> = {
  pending: { label: "Pending Review", className: "bg-[#fff1dd] text-[#b45309]" },
  accepted: { label: "Accepted", className: "bg-[#d9f6eb] text-[#075b43]" },
  rejected: { label: "Rejected", className: "bg-[#ffe4e6] text-[#be123c]" },
};

const avatarStyles = [
  "bg-[#d9f6eb] text-[#075b43]",
  "bg-[#ffe9d6] text-[#c2410c]",
  "bg-[#e7f0ff] text-[#2563eb]",
  "bg-[#efe7ff] text-[#7c3aed]",
];

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

type FilterTab = "all" | ApplicantStatus;

export default function TutorApplicantsPage() {
  const { tuitions, applicants, setApplicantStatus } = useTutorStore();

  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<FilterTab>("all");
  const [tuitionFilter, setTuitionFilter] = useState<string>("all");
  const [page, setPage] = useState(1);

  const counts = useMemo(
    () => ({
      all: applicants.length,
      pending: applicants.filter((a) => a.status === "pending").length,
      accepted: applicants.filter((a) => a.status === "accepted").length,
      rejected: applicants.filter((a) => a.status === "rejected").length,
    }),
    [applicants]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return applicants.filter((applicant) => {
      if (statusFilter !== "all" && applicant.status !== statusFilter) {
        return false;
      }

      if (tuitionFilter !== "all" && applicant.tuitionId !== tuitionFilter) {
        return false;
      }

      if (
        needle &&
        !applicant.name.toLowerCase().includes(needle) &&
        !applicant.college.toLowerCase().includes(needle) &&
        !applicant.email.toLowerCase().includes(needle)
      ) {
        return false;
      }

      return true;
    });
  }, [applicants, statusFilter, tuitionFilter, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const start = filtered.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
  const end = Math.min(currentPage * PER_PAGE, filtered.length);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, end);

  const activeTuitionCount = tuitions.filter(
    (tuition) => tuition.active
  ).length;

  const tuitionTitleOf = (applicant: TutorApplicant) =>
    applicant.tuitionTitle ||
    tuitions.find((tuition) => tuition.id === applicant.tuitionId)?.title ||
    "Tuition Post";

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "pending", label: "Pending", count: counts.pending },
    { key: "accepted", label: "Accepted", count: counts.accepted },
    { key: "rejected", label: "Rejected", count: counts.rejected },
  ];

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
          Manage Applicants
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
          Review, vet, and admit prospective students across your active tuition
          batches.
        </p>
      </div>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search applicant by name, college..."
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            className="h-10 w-full rounded-lg border border-slate-200 bg-white pr-4 pl-9 text-sm text-[#26334a] outline-none transition-colors placeholder:text-[#8993a5] focus:border-[#0b3d2c]/40"
          />
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const active = statusFilter === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.key);
                  setPage(1);
                }}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors",
                  active
                    ? "border-[#0b3d2c] bg-[#0b3d2c] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                )}
              >
                {tab.label}{" "}
                <span className={active ? "text-white/70" : "text-slate-400"}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        <select
          value={tuitionFilter}
          onChange={(event) => {
            setTuitionFilter(event.target.value);
            setPage(1);
          }}
          className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-[#26334a] outline-none transition-colors focus:border-[#0b3d2c]/40 sm:w-auto sm:max-w-full lg:max-w-[360px]"
          aria-label="Filter by tuition post"
        >
          <option value="all">
            All Tuition Posts ({activeTuitionCount} Active)
          </option>
          {tuitions.map((tuition) => (
            <option key={tuition.id} value={tuition.id}>
              {tuition.title}
            </option>
          ))}
        </select>
      </div>

      {/* Applicant cards */}
      <div className="mt-5 flex flex-col gap-4">
        <AnimatePresence initial={false}>
          {visible.map((applicant, index) => {
            const tuition = tuitions.find(
              (item) => item.id === applicant.tuitionId
            );
            const status = statusStyles[applicant.status];

            return (
              <motion.article
                key={applicant.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)] sm:p-5"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start gap-3">
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold",
                      avatarStyles[index % avatarStyles.length]
                    )}
                  >
                    {initialsOf(applicant.name)}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-[15px] font-bold text-[#17233d]">
                        {applicant.name}
                      </h2>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                          status.className
                        )}
                      >
                        {status.label}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5 break-all">
                        <Mail className="size-3.5 shrink-0" />
                        {applicant.email}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Phone className="size-3.5 shrink-0" />
                        {applicant.phone}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-medium text-[#4a5bb8]">
                      {applicant.college}
                    </p>
                  </div>

                  <p className="shrink-0 text-[11px] text-slate-400">
                    {applicant.appliedAt}
                  </p>
                </div>

                {/* Tuition + schedule */}
                <div className="mt-3 rounded-lg bg-[#f8f9fc] p-3">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                    <span className="font-bold tracking-wide text-slate-500 uppercase">
                      Tuition:
                    </span>
                    <span className="font-semibold text-[#17233d]">
                      {tuitionTitleOf(applicant)}
                    </span>
                    {tuition && (
                      <span className="font-bold text-[#0f7a5f]">
                        ৳ {tuition.fee.toLocaleString("en-US")} /month
                      </span>
                    )}
                  </p>

                  <p className="mt-1.5 flex items-start gap-1.5 text-xs text-slate-600">
                    <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-slate-400" />
                    <span>
                      <span className="font-semibold">
                        {applicant.status === "accepted"
                          ? "Slot Confirmed:"
                          : "Preferred Schedule:"}
                      </span>{" "}
                      {applicant.schedule}
                    </span>
                  </p>

                  <p className="mt-2 border-l-2 border-[#0b3d2c]/30 pl-3 text-xs leading-relaxed text-slate-600 italic">
                    &quot;{applicant.note}&quot;
                  </p>
                </div>

                {/* Details + actions */}
                <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                  <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-3">
                    <div>
                      <p className="text-[9px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                        Previous Result (SSC)
                      </p>
                      <p className="mt-1 text-[13px] font-bold text-[#17233d]">
                        {applicant.prevResult}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {applicant.prevResultSub}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                        Student Contact
                      </p>
                      <p className="mt-1 text-[13px] font-bold text-[#17233d]">
                        {applicant.contact}
                      </p>
                    </div>

                    <div>
                      <p className="text-[9px] font-bold tracking-[0.06em] text-slate-400 uppercase">
                        Residence / Location
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-[13px] font-bold text-[#17233d]">
                        <MapPin className="size-3.5 shrink-0 text-slate-400" />
                        {applicant.residence}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {applicant.residenceSub}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3">
                    {applicant.status === "pending" ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setApplicantStatus(applicant.id, "accepted")
                          }
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0b3d2c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440]"
                        >
                          <UserCheck className="size-4" />
                          Accept
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setApplicantStatus(applicant.id, "rejected")
                          }
                          className="text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
                        >
                          Reject
                        </button>
                      </>
                    ) : applicant.status === "accepted" ? (
                      <>
                        <button
                          type="button"
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#0b3d2c] px-4 text-sm font-semibold text-[#0b3d2c] transition-colors hover:bg-[#f0f7f4]"
                        >
                          Schedule 1st Class
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setApplicantStatus(applicant.id, "rejected")
                          }
                          className="text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
                        >
                          Reject / Reschedule
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setApplicantStatus(applicant.id, "accepted")
                          }
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0b3d2c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440]"
                        >
                          <UserCheck className="size-4" />
                          Accept
                        </button>
                        <span className="text-sm font-medium text-slate-400">
                          Rejected
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>

        {visible.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-600">
              No applicants found.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Try a different search term or clear the active filters.
            </p>
          </div>
        )}
      </div>

      {/* Footer + pagination */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-slate-500">
          Showing {start} to {end} of {filtered.length} applicant
          {filtered.length === 1 ? "" : "s"}
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage <= 1}
            onClick={() => setPage(currentPage - 1)}
            className="flex size-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft className="size-3.5" />
          </button>

          {Array.from({ length: pageCount }, (_, index) => index + 1).map(
            (pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                aria-current={pageNumber === currentPage ? "page" : undefined}
                className={cn(
                  "flex size-7 items-center justify-center rounded-md border text-xs font-bold transition-colors",
                  pageNumber === currentPage
                    ? "border-[#0b3d2c] bg-[#0b3d2c] text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                )}
              >
                {pageNumber}
              </button>
            )
          )}

          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage >= pageCount}
            onClick={() => setPage(currentPage + 1)}
            className="flex size-7 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}