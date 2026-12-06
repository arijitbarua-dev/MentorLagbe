"use client";

import Link from "next/link";
import { useState } from "react";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  FileText,
  Gavel,
  MapPin,
  Receipt,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";

import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import { useAdminStore } from "@/app/components/AdminStore";
import type { TuitionApprovalStatus } from "@/app/components/adminData";
import { cn } from "@/lib/utils";

const queueTabs: {
  key: TuitionApprovalStatus;
  label: string;
  countKey: "pendingTuitions" | "approvedTuitions" | "rejectedTuitions";
}[] = [
  { key: "pending", label: "Pending", countKey: "pendingTuitions" },
  { key: "approved", label: "Approved", countKey: "approvedTuitions" },
  { key: "rejected", label: "Rejected", countKey: "rejectedTuitions" },
];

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

const subscriptionPill: Record<
  string,
  { label: string; className: string }
> = {
  active: { label: "Active", className: "bg-[#d9f6eb] text-[#075b43]" },
  past_due: { label: "Past Due", className: "bg-[#fff1dd] text-[#b45309]" },
  canceled: { label: "Canceled", className: "bg-slate-100 text-slate-500" },
};

/** Tiny revenue sparkline for the dark Stripe card. */
function RevenueSparkline() {
  return (
    <svg
      width="96"
      height="28"
      viewBox="0 0 96 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M0 24 L12 21 L24 22 L36 16 L48 18 L60 12 L72 13 L84 7 L96 3"
        stroke="#6ee7b7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 24 L12 21 L24 22 L36 16 L48 18 L60 12 L72 13 L84 7 L96 3 L96 28 L0 28 Z"
        fill="url(#sparkFill)"
        opacity="0.35"
      />
      <defs>
        <linearGradient id="sparkFill" x1="48" y1="3" x2="48" y2="28">
          <stop stopColor="#6ee7b7" />
          <stop offset="1" stopColor="#6ee7b7" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function AdminDashboardPage() {
  const { stats, tuitions, setTuitionStatus, subscriptions } = useAdminStore();
  const [queueTab, setQueueTab] = useState<TuitionApprovalStatus>("pending");

  const queuePosts = tuitions.filter(
    (tuition) => tuition.approvalStatus === queueTab
  );

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
          Executive Control Center
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
          Platform-wide oversight — user growth, tuition moderation and Stripe
          revenue in one place.
        </p>
      </div>

      {/* Stats Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Total Users"
          value={stats.totalUsers.toLocaleString("en-US")}
          sub={
            <span>
              <span className="font-medium text-[#0f7a5f]">+312</span> this
              month • {stats.students.toLocaleString("en-US")} students
            </span>
          }
          icon={<Users className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />

        <DashboardStatCard
          label="Total Tutors"
          value={stats.tutors.toLocaleString("en-US")}
          sub={
            <span>
              <span className="inline-flex items-center gap-1 font-medium text-[#0f7a5f]">
                <BadgeCheck className="size-3.5" />
                {stats.verifiedTutors.toLocaleString("en-US")} verified
              </span>{" "}
              • {stats.admins} admins
            </span>
          }
          icon={<BadgeCheck className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Pending vs. Approved Tuitions"
          value={`${stats.pendingTuitions} / ${stats.approvedTuitions.toLocaleString("en-US")}`}
          sub={
            <span>
              <span className="font-medium text-[#b45309]">
                {stats.pendingTuitions} awaiting review
              </span>{" "}
              • {stats.rejectedTuitions} rejected
            </span>
          }
          icon={<FileText className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          dark
          label="Total Stripe Revenue"
          value={`BDT ${stats.stripeRevenue.toLocaleString("en-US")}`}
          badge={
            <span className="inline-flex items-center gap-1 rounded-full bg-[#6ee7b7]/20 px-2 py-0.5 text-[10px] font-bold text-[#6ee7b7]">
              <TrendingUp className="size-3" />
              +12.4%
            </span>
          }
          sub={
            <span className="flex flex-wrap items-center gap-2">
              <RevenueSparkline />
              <span>Collected • {stats.activeSubscriptions.toLocaleString("en-US")} active subscriptions</span>
            </span>
          }
          icon={<CreditCard className="size-5 text-[#6ee7b7]" />}
        />
      </section>

      {/* Moderation Queue + Stripe Subscriptions */}
      <section className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Urgent Moderation Queue */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#fff1dd]">
                <Gavel className="size-4.5 text-[#d97706]" />
              </span>
              <div>
                <h2 className="text-[15px] font-bold text-[#101a30]">
                  Urgent Moderation Queue
                </h2>
                <p className="text-xs text-slate-500">
                  Approve or reject tutor tuition listings.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {queueTabs.map((tab) => {
                const active = queueTab === tab.key;

                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setQueueTab(tab.key)}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                      active
                        ? "border-[#0b3d2c] bg-[#0b3d2c] text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                    )}
                  >
                    {tab.label}{" "}
                    <span className={active ? "text-white/70" : "text-slate-400"}>
                      {stats[tab.countKey]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-3 p-4 sm:p-5">
            <AnimatePresence initial={false}>
              {queuePosts.map((tuition) => {
                const pill = statusPill[tuition.approvalStatus];

                return (
                  <motion.article
                    key={tuition.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-lg border border-slate-200 bg-[#f8f9fc] p-4"
                  >
                    <div className="flex flex-wrap items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold leading-snug text-[#17233d]">
                            {tuition.title}
                          </h3>
                          <span
                            className={cn(
                              "rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                              pill.className
                            )}
                          >
                            {pill.label}
                          </span>
                        </div>

                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                          <span>
                            {tuition.subject} • {tuition.classLevel}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="size-3.5 shrink-0" />
                            {modeLabels[tuition.mode]}
                            {tuition.location ? ` • ${tuition.location}` : ""}
                          </span>
                          <span>
                            ৳ {tuition.fee.toLocaleString("en-US")}/month
                          </span>
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          <span className="font-semibold text-[#26334a]">
                            {tuition.tutorName}
                          </span>{" "}
                          • {tuition.tutorEmail} • {tuition.submittedAgo}
                        </p>

                        {tuition.violationNote && (
                          <p className="mt-2 border-l-2 border-red-300 pl-3 text-xs leading-relaxed text-red-600">
                            {tuition.violationNote}
                          </p>
                        )}
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {tuition.approvalStatus !== "approved" && (
                          <button
                            type="button"
                            onClick={() =>
                              setTuitionStatus(tuition.id, "approved")
                            }
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#0b3d2c] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#0f5440]"
                          >
                            <CheckCircle2 className="size-3.5" />
                            Approve
                          </button>
                        )}

                        {tuition.approvalStatus !== "rejected" && (
                          <button
                            type="button"
                            onClick={() =>
                              setTuitionStatus(tuition.id, "rejected")
                            }
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                          >
                            <XCircle className="size-3.5" />
                            Reject
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>

            {queuePosts.length === 0 && (
              <div className="rounded-lg border border-dashed border-slate-300 px-6 py-10 text-center">
                <p className="text-sm font-medium text-slate-600">
                  {queueTab === "pending"
                    ? "Queue is clear — no tuitions awaiting review."
                    : `No ${queueTab} tuitions in the current batch.`}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Decisions you make appear in the other tabs instantly.
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 sm:px-5">
            <p className="text-xs text-slate-500">
              Showing {queuePosts.length} of {stats.totalTuitions.toLocaleString("en-US")} tuition posts
            </p>

            <Link
              href="/dashboard/admin/tutions"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b3d2c] transition-colors hover:text-[#0f5440]"
            >
              Open full approval flow
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Stripe Subscriptions */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-4 sm:px-5">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-[#e7f0ff]">
                <Receipt className="size-4.5 text-[#2563eb]" />
              </span>
              <div>
                <h2 className="text-[15px] font-bold text-[#101a30]">
                  Stripe Subscriptions
                </h2>
                <p className="text-xs text-slate-500">
                  Recurring billing across Pro plans.
                </p>
              </div>
            </div>
          </div>

          <ul className="divide-y divide-slate-100">
            {subscriptions.map((subscription) => {
              const pill = subscriptionPill[subscription.status];

              return (
                <li key={subscription.id} className="px-4 py-3.5 sm:px-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#17233d]">
                        {subscription.userName}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {subscription.email}
                      </p>
                    </div>

                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                        pill.className
                      )}
                    >
                      {pill.label}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#26334a]">
                      {subscription.planName} •{" "}
                      <span className="text-[#0f7a5f]">
                        BDT {subscription.amount}
                        /{subscription.interval}
                      </span>
                    </span>

                    <span className="text-slate-500">
                      {subscription.status === "canceled"
                        ? `Ended ${subscription.activatedOn}`
                        : `Activated ${subscription.activatedOn}`}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>

          {subscriptions.length === 0 && (
            <p className="px-4 py-6 text-center text-xs text-slate-500 sm:px-5">
              No active Pro subscriptions yet.
            </p>
          )}

          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 sm:px-5">
            <p className="text-xs text-slate-500">
              {stats.activeSubscriptions.toLocaleString("en-US")} active
              subscriptions
            </p>

            <Link
              href="/dashboard/admin/transactions"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0b3d2c] transition-colors hover:text-[#0f5440]"
            >
              View transactions
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}