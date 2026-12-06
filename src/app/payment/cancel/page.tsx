import Link from "next/link";
import { ArrowRight, Ban, CheckCircle2, XCircle } from "lucide-react";

// Reads `searchParams` per request to adapt the copy — this route must block.
export const instant = false;

export default async function CancelPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  const isPlan = (await searchParams).kind === "plan";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f8fc] px-4 py-12">
      <div className="w-full max-w-[460px] rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_8px_30px_rgba(16,24,40,0.06)] sm:p-8">
        {/* Cancel Icon */}
        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#ffedd5] text-[#9a3412]">
          <XCircle className="size-6" />
        </div>

        {/* Heading */}
        <h1 className="mt-4 text-center text-2xl font-bold tracking-tight text-[#101828] sm:text-[26px]">
          Payment Cancelled
        </h1>
        <p className="mt-1.5 text-center text-xs leading-relaxed text-[#667085] sm:text-sm">
          {isPlan
            ? "Your Stripe checkout was cancelled and no payment was made. Your Pro plan has not been activated."
            : "Your Stripe checkout was cancelled and no payment was made. Your tuition application has not been submitted."}
        </p>

        {/* Session Summary */}
        <section className="mt-6 space-y-3 rounded-xl border border-[#e5e9f2] bg-[#f8f9fc] p-4 text-xs">
          <div className="flex items-center justify-between gap-3 border-b border-[#e5e9f2] pb-3">
            <span className="text-[#667085]">Charge Status</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#d9f6eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#075b43]">
              <CheckCircle2 className="size-3" />
              No amount charged
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[#667085]">
              {isPlan ? "Plan Status" : "Application Status"}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ffedd5] px-2.5 py-0.5 text-[11px] font-semibold text-[#9a3412]">
              <Ban className="size-3" />
              {isPlan ? "Not activated" : "Not submitted"}
            </span>
          </div>
        </section>

        {/* Actions */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Link
            href={isPlan ? "/pricing" : "/tutions"}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-[#194432] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#123325]"
          >
            {isPlan ? "View Pricing" : "Browse Tuitions"}
            <ArrowRight className="size-3.5" />
          </Link>

          <Link
            href="/dashboard"
            className="inline-flex h-10 items-center justify-center rounded-xl border border-[#d0d5dd] bg-white px-4 text-xs font-semibold text-[#101828] transition-colors hover:bg-[#f8fafc]"
          >
            Go to Dashboard
          </Link>
        </div>

        {/* Support Footer */}
        <p className="mt-5 border-t border-[#eef2f6] pt-4 text-center text-[11px] leading-relaxed text-[#667085]">
          Having trouble with your card or Stripe checkout? Contact{" "}
          <span className="font-semibold text-[#101828]">
            support@mentorlagbe.com
          </span>{" "}
          or call{" "}
          <span className="font-semibold text-[#101828]">+880 1700-123456.</span>
        </p>
      </div>
    </main>
  );
}
