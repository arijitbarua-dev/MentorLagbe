"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  Copy,
  CreditCard,
  Download,
  FileText,
  Lock,
  XCircle,
} from "lucide-react";

import {
  fetchPaymentSummary,
  type PaymentSummaryData,
} from "@/lib/actions/payment";

function formatAmount(amount: number, currency: string) {
  const value = (amount / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${currency.toUpperCase()} ${value}`;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#f6f8fc] px-4 py-12">
          <p className="text-sm font-medium text-[#667085]">
            Confirming your payment...
          </p>
        </main>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id") ?? "";

  const [summary, setSummary] = useState<PaymentSummaryData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sessionId) {
      setError("Missing payment session reference.");
      return;
    }

    let active = true;
    void (async () => {
      const result = await fetchPaymentSummary(sessionId);
      if (!active) return;
      if (!result.ok || !result.data) {
        setError(result.message ?? "We could not verify your payment.");
        return;
      }
      setSummary(result.data);
    })();

    return () => {
      active = false;
    };
  }, [sessionId]);

  function handleCopyTransactionId(transactionId: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(transactionId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (error || summary?.status === "unpaid") {
    return (
      <StateCard
        icon={
          <span className="flex size-12 items-center justify-center rounded-full bg-[#ffedd5] text-[#9a3412]">
            <XCircle className="size-6" />
          </span>
        }
        heading="Payment Not Confirmed"
        message={
          error ??
          "Your payment has not been completed, so your application was not submitted."
        }
      />
    );
  }

  if (!summary) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f6f8fc] px-4 py-12">
        <p className="text-sm font-medium text-[#667085]">
          Confirming your payment...
        </p>
      </main>
    );
  }

  const transactionId = summary.transactionId ?? "";
  const isPlan = summary.kind === "plan";
  const cardLabel = summary.cardLast4
    ? `Stripe •••• ${summary.cardLast4}`
    : "Stripe";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8fc] px-4 py-12">
      <div className="w-full max-w-[480px] rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_8px_30px_rgba(16,24,40,0.06)] sm:p-8">
        {/* Success Icon — the celebratory moment */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 16 }}
          className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#194432] text-white"
        >
          <Check className="size-6" strokeWidth={2.5} />
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.35 }}
          className="mt-4 text-center text-2xl font-bold tracking-tight text-[#101828] sm:text-[26px]"
        >
          Payment Successful!
        </motion.h1>
        <p className="mt-1.5 text-center text-xs leading-relaxed text-[#667085] sm:text-sm">
          {isPlan
            ? "Your Pro plan is now active — unlimited tuition posts and bookmarks are unlocked."
            : summary.tuitionTitle
              ? `Your payment for "${summary.tuitionTitle}" was successful and your application has been sent to the tutor.`
              : "Your payment was successful and your application has been sent to the tutor."}
        </p>

        {/* Transaction Summary */}
        <section className="mt-6 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#e5e9f2] pb-3">
            <h2 className="text-xs font-bold text-[#101828]">
              Transaction Summary
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#d9f6eb] px-2.5 py-0.5 text-[10px] font-bold text-[#075b43]">
              <span className="size-1.5 rounded-full bg-[#075b43]" />
              Payment Confirmed
            </span>
          </div>

          <dl className="mt-3 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">
                {isPlan ? "Plan" : "Tuition"}
              </dt>
              <dd className="truncate font-semibold text-[#101828]">
                {isPlan
                  ? summary.planName || "Pro Monthly"
                  : summary.tuitionTitle || "Tuition Application"}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Amount Paid</dt>
              <dd className="text-base font-bold text-[#101828]">
                {formatAmount(summary.amount ?? 0, summary.currency ?? "bdt")}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Transaction ID</dt>
              <dd className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#101828]">
                <span className="max-w-[190px] truncate">{transactionId}</span>
                <button
                  type="button"
                  onClick={() => handleCopyTransactionId(transactionId)}
                  aria-label="Copy transaction ID"
                  className="rounded p-0.5 text-[#667085] transition-colors hover:bg-slate-200 hover:text-[#101828]"
                >
                  {copied ? (
                    <Check className="size-3.5 text-[#075b43]" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Date</dt>
              <dd className="font-medium text-[#101828]">
                {summary.paidAt ? formatDate(summary.paidAt) : "—"}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Payment Method</dt>
              <dd className="inline-flex items-center gap-1.5 font-medium text-[#101828]">
                <CreditCard className="size-3.5 text-[#667085]" />
                {cardLabel}
              </dd>
            </div>
          </dl>
        </section>

        {/* What Happens Next */}
        <section className="mt-5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
            What Happens Next
          </p>

          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-2.5 text-[11px] font-medium text-[#344054]">
              <FileText className="size-4 shrink-0 text-[#194432]" />
              <span>
                {isPlan ? "Pro plan activated" : "Application submitted"}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-2.5 text-[11px] font-medium text-[#344054]">
              <BadgeCheck className="size-4 shrink-0 text-[#194432]" />
              <span>
                {isPlan ? "Limits lifted instantly" : "Shared with the tutor"}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-2.5 text-[11px] font-medium text-[#344054]">
              <CalendarDays className="size-4 shrink-0 text-[#194432]" />
              <span>Track it in your dashboard</span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#194432] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#123325]"
          >
            Go to Dashboard
            <ArrowRight className="size-3.5" />
          </Link>

          <Link
            href={
              isPlan ? "/tutions" : "/dashboard/student/my-applications"
            }
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#d0d5dd] bg-white px-4 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#f8fafc]"
          >
            {isPlan ? "Browse Tuitions" : "View My Applications"}
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#d0d5dd] bg-white px-4 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#f8fafc] sm:col-span-2"
          >
            <Download className="size-3.5" />
            Download Receipt (PDF)
          </button>
        </div>

        {/* Footer */}
        <p className="mt-5 flex items-center justify-center gap-1.5 border-t border-[#eef2f6] pt-4 text-center text-[11px] text-[#667085]">
          <Lock className="size-3 shrink-0" />
          Powered by Stripe Official • 256-bit SSL Encrypted
        </p>
      </div>
    </main>
  );
}

function StateCard({
  icon,
  heading,
  message,
}: {
  icon: React.ReactNode;
  heading: string;
  message: string;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8fc] px-4 py-12">
      <div className="w-full max-w-[460px] rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_8px_30px_rgba(16,24,40,0.06)] sm:p-8">
        <div className="mx-auto flex size-12 items-center justify-center">
          {icon}
        </div>

        <h1 className="mt-4 text-center text-2xl font-bold tracking-tight text-[#101828] sm:text-[26px]">
          {heading}
        </h1>
        <p className="mt-1.5 text-center text-xs leading-relaxed text-[#667085] sm:text-sm">
          {message}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href="/tutions"
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#194432] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#123325]"
          >
            Browse Tuitions
            <ArrowRight className="size-3.5" />
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#d0d5dd] bg-white px-4 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#f8fafc]"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
