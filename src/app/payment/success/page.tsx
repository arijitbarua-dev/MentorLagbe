"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Check,
  Copy,
  CreditCard,
  Download,
  Infinity as InfinityIcon,
  Lock,
} from "lucide-react";

const TRANSACTION_ID = "txn_3Pq9w1lk2890xM01";

export default function SuccessPage() {
  const [copied, setCopied] = useState(false);

  function handleCopyTransactionId() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(TRANSACTION_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8fc] px-4 py-12">
      <div className="w-full max-w-[480px] rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_8px_30px_rgba(16,24,40,0.06)] sm:p-8">
        {/* Success Icon */}
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#194432] text-white">
          <Check className="size-6" strokeWidth={2.5} />
        </div>

        {/* Heading */}
        <h1 className="mt-4 text-center text-2xl font-bold tracking-tight text-[#101828] sm:text-[26px]">
          Payment Successful!
        </h1>
        <p className="mt-1.5 text-center text-xs leading-relaxed text-[#667085] sm:text-sm">
          Your Pro Plan subscription is now active. Thank you for upgrading with
          Stripe.
        </p>

        {/* Transaction Summary */}
        <section className="mt-6 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#e5e9f2] pb-3">
            <h2 className="text-xs font-bold text-[#101828]">
              Transaction Summary
            </h2>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#d9f6eb] px-2.5 py-0.5 text-[10px] font-bold text-[#075b43]">
              <span className="size-1.5 rounded-full bg-[#075b43]" />
              Succeeded • Active
            </span>
          </div>

          <dl className="mt-3 space-y-2.5 text-xs">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Plan Name</dt>
              <dd className="font-semibold text-[#101828]">
                Pro Plan — Monthly
              </dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Amount Paid</dt>
              <dd className="text-base font-bold text-[#101828]">BDT 499.00</dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Transaction ID</dt>
              <dd className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#101828]">
                <span>{TRANSACTION_ID}</span>
                <button
                  type="button"
                  onClick={handleCopyTransactionId}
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
              <dd className="font-medium text-[#101828]">14 May 2026</dd>
            </div>

            <div className="flex items-center justify-between gap-3">
              <dt className="text-[#667085]">Payment Method</dt>
              <dd className="inline-flex items-center gap-1.5 font-medium text-[#101828]">
                <CreditCard className="size-3.5 text-[#667085]" />
                Stripe •••• 4242
              </dd>
            </div>
          </dl>
        </section>

        {/* What's Unlocked */}
        <section className="mt-5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
            What&apos;s Unlocked
          </p>

          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-2.5 text-[11px] font-medium text-[#344054]">
              <InfinityIcon className="size-4 shrink-0 text-[#194432]" />
              <span>Unlimited applications &amp; listings</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-2.5 text-[11px] font-medium text-[#344054]">
              <BadgeCheck className="size-4 shrink-0 text-[#194432]" />
              <span>Priority badge</span>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-2.5 text-[11px] font-medium text-[#344054]">
              <Bell className="size-4 shrink-0 text-[#194432]" />
              <span>Instant alerts</span>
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

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl border border-[#d0d5dd] bg-white px-4 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#f8fafc]"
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
