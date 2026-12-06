"use client";

import { useMemo, useState } from "react";

import {
  ArrowUpDown,
  BadgeDollarSign,
  CreditCard,
  Download,
  Receipt,
  Search,
  TrendingUp,
} from "lucide-react";

import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import { useAdminStore } from "@/app/components/AdminStore";
import type { TransactionStatus, UserRole } from "@/app/components/adminData";
import { cn } from "@/lib/utils";

const PER_PAGE = 10;

type StatusTab = "all" | TransactionStatus;
type DateFilter = "any" | "7" | "30";
type PlanFilter = "all" | "Pro Monthly" | "Tuition Fee";

const statusPill: Record<
  TransactionStatus,
  { label: string; className: string }
> = {
  pending: { label: "Pending", className: "bg-[#e7f0ff] text-[#1d4ed8]" },
  succeeded: { label: "Succeeded", className: "bg-[#d9f6eb] text-[#075b43]" },
  refunded: { label: "Refunded", className: "bg-[#fff1dd] text-[#b45309]" },
  failed: { label: "Failed", className: "bg-[#ffe4e6] text-[#be123c]" },
};

const rolePill: Record<UserRole, { label: string; className: string }> = {
  student: { label: "Student", className: "bg-[#e7f0ff] text-[#2563eb]" },
  tutor: { label: "Tutor", className: "bg-[#d9f6eb] text-[#075b43]" },
  admin: { label: "Admin", className: "bg-[#efe7ff] text-[#7c3aed]" },
};

const amountColor: Record<TransactionStatus, string> = {
  pending: "text-[#1d4ed8]",
  succeeded: "text-[#0f7a5f]",
  refunded: "text-[#b45309]",
  failed: "text-[#be123c]",
};

export default function AdminTransactionsPage() {
  const { payments, paymentsLoaded } = useAdminStore();
  const [query, setQuery] = useState("");
  const [statusTab, setStatusTab] = useState<StatusTab>("all");
  const [planFilter, setPlanFilter] = useState<PlanFilter>("all");
  const [dateFilter, setDateFilter] = useState<DateFilter>("any");
  const [page, setPage] = useState(1);

  const counts = useMemo(
    () => ({
      all: payments.length,
      pending: payments.filter((t) => t.status === "pending").length,
      succeeded: payments.filter((t) => t.status === "succeeded").length,
      refunded: payments.filter((t) => t.status === "refunded").length,
      failed: payments.filter((t) => t.status === "failed").length,
    }),
    [payments]
  );

  const stats = useMemo(() => {
    const sum = (status: TransactionStatus) =>
      payments
        .filter((t) => t.status === status)
        .reduce((total, t) => total + t.amount, 0);

    return {
      gross: sum("succeeded"),
      refunded: sum("refunded"),
      failed: sum("failed"),
      count: payments.length,
      succeeded: counts.succeeded,
      pending: counts.pending,
      refundedCount: counts.refunded,
      failedCount: counts.failed,
    };
  }, [payments, counts]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return payments.filter((transaction) => {
      if (statusTab !== "all" && transaction.status !== statusTab) return false;
      if (planFilter !== "all" && transaction.planName !== planFilter) {
        return false;
      }

      if (dateFilter !== "any") {
        const days = Number(dateFilter);
        const txTime = new Date(`${transaction.dateISO}T00:00:00Z`).getTime();
        if (Date.now() - txTime > days * 24 * 60 * 60 * 1000) return false;
      }

      if (
        needle &&
        !transaction.userName.toLowerCase().includes(needle) &&
        !transaction.email.toLowerCase().includes(needle) &&
        !transaction.transactionId.toLowerCase().includes(needle) &&
        !transaction.planName.toLowerCase().includes(needle)
      ) {
        return false;
      }

      return true;
    });
  }, [payments, statusTab, planFilter, dateFilter, query]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, pageCount);
  const start = filtered.length === 0 ? 0 : (currentPage - 1) * PER_PAGE + 1;
  const end = Math.min(currentPage * PER_PAGE, filtered.length);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, end);

  /** Date range covered by the loaded payments, for the summary card. */
  const dateRange = useMemo(() => {
    if (payments.length === 0) return "No records yet";
    const times = payments
      .map((p) => Date.parse(p.dateISO))
      .filter((t) => Number.isFinite(t));
    if (times.length === 0) return "No records yet";
    const format = (t: number) =>
      new Date(t).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    return `${format(Math.min(...times))} – ${format(Math.max(...times))}`;
  }, [payments]);

  const tabs: { key: StatusTab; label: string; count: number }[] = [
    { key: "all", label: "All", count: counts.all },
    { key: "pending", label: "Pending", count: counts.pending },
    { key: "succeeded", label: "Succeeded", count: counts.succeeded },
    { key: "refunded", label: "Refunded", count: counts.refunded },
    { key: "failed", label: "Failed", count: counts.failed },
  ];

  return (
    <div className="mx-auto w-full max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
            Transaction Management
          </h1>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
            All Stripe subscription payment records from the payments
            collection.
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Gross Revenue"
          value={`BDT ${stats.gross.toFixed(2)}`}
          sub={
            <span>
              <span className="font-medium text-[#0f7a5f]">
                {stats.succeeded} succeeded
              </span>{" "}
              payments
            </span>
          }
          icon={<BadgeDollarSign className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Refunded"
          value={`BDT ${stats.refunded.toFixed(2)}`}
          sub={`${stats.refundedCount} refunded charge${
            stats.refundedCount === 1 ? "" : "s"
          }`}
          icon={<Receipt className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          label="Failed Charges"
          value={`BDT ${stats.failed.toFixed(2)}`}
          sub={`${stats.failedCount} failed attempt${
            stats.failedCount === 1 ? "" : "s"
          }`}
          icon={<CreditCard className="size-5 text-[#e11d48]" />}
          iconClassName="bg-[#ffe4e6]"
        />

        <DashboardStatCard
          label="Total Transactions"
          value={stats.count}
          sub={
            <span>
              <span className="font-medium text-[#0f7a5f]">{dateRange}</span>
            </span>
          }
          icon={<TrendingUp className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />
      </section>

      {/* Toolbar */}
      <div className="mt-6 flex flex-col gap-3 xl:flex-row xl:flex-wrap xl:items-center xl:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            placeholder="Search name, email, txn ID..."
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
            const active = statusTab === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusTab(tab.key);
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

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            Plan
            <select
              value={planFilter}
              onChange={(event) => {
                setPlanFilter(event.target.value as PlanFilter);
                setPage(1);
              }}
              className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-[#26334a] outline-none transition-colors focus:border-[#0b3d2c]/40"
              aria-label="Filter by plan"
            >
              <option value="all">All plans</option>
              <option value="Pro Monthly">Pro Monthly</option>
              <option value="Tuition Fee">Tuition Fee</option>
            </select>
          </label>

          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <ArrowUpDown className="size-4 shrink-0" />
            Date
            <select
              value={dateFilter}
              onChange={(event) => {
                setDateFilter(event.target.value as DateFilter);
                setPage(1);
              }}
              className="h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-[#26334a] outline-none transition-colors focus:border-[#0b3d2c]/40"
              aria-label="Filter by date"
            >
              <option value="any">Any date</option>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
            </select>
          </label>
        </div>
      </div>

      {/* Transactions table */}
      <div className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1080px] border-collapse text-left">
            <thead>
              <tr className="bg-[#f8f9fc]">
                <th className="w-[180px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  User Name
                </th>
                <th className="w-[220px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Email
                </th>
                <th className="w-[100px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Role
                </th>
                <th className="w-[120px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Plan Name
                </th>
                <th className="w-[100px] px-4 py-3 text-right text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Amount
                </th>
                <th className="w-[160px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Transaction ID
                </th>
                <th className="w-[120px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Payment Date
                </th>
                <th className="w-[110px] px-4 py-3 text-[10px] font-semibold tracking-[0.06em] text-slate-500 uppercase">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {visible.map((transaction) => {
                const status = statusPill[transaction.status];
                const role = rolePill[transaction.role];

                return (
                  <tr
                    key={transaction.id}
                    className="border-t border-slate-100 align-middle transition-colors hover:bg-slate-50/70"
                  >
                    {/* User Name */}
                    <td className="px-4 py-3.5">
                      <p className="truncate text-sm font-bold text-[#17233d]">
                        {transaction.userName}
                      </p>
                    </td>

                    {/* Email */}
                    <td className="px-4 py-3.5">
                      <p className="truncate text-xs text-slate-500">
                        {transaction.email}
                      </p>
                    </td>

                    {/* Role */}
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold",
                          role.className
                        )}
                      >
                        {role.label}
                      </span>
                    </td>

                    {/* Plan Name */}
                    <td className="px-4 py-3.5 text-sm font-semibold text-[#26334a]">
                      {transaction.planName}
                    </td>

                    {/* Amount */}
                    <td
                      className={cn(
                        "px-4 py-3.5 text-right text-sm font-bold",
                        amountColor[transaction.status]
                      )}
                    >
                      {`BDT ${transaction.amount.toFixed(2)}`}
                    </td>

                    {/* Transaction ID */}
                    <td className="px-4 py-3.5">
                      <code className="rounded bg-slate-100 px-1.5 py-1 font-mono text-[11px] font-semibold text-[#4a5bb8]">
                        {transaction.transactionId}
                      </code>
                    </td>

                    {/* Payment Date */}
                    <td className="px-4 py-3.5 text-xs font-medium text-slate-500">
                      {transaction.paymentDate}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold",
                          status.className
                        )}
                      >
                        {status.label}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-sm font-medium text-slate-600">
              {paymentsLoaded ? "No transactions found." : "Loading transactions..."}
            </p>
            {paymentsLoaded && (
              <p className="mt-1 text-xs text-slate-500">
                Try a different search term or clear the active filters.
              </p>
            )}
          </div>
        )}

        {/* Footer + pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-4 py-3">
          <p className="text-xs text-slate-500">
            Showing {start} to {end} of {filtered.length} transaction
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
              ‹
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
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}