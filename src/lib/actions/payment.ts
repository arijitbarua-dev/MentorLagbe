"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";

const API_BASE = process.env.NEXT_PUBLIC_API_URL;

export type CheckoutResult = {
  ok: boolean;
  url?: string;
  message?: string;
  signIn?: boolean;
};

export type PaymentSummaryData = {
  status: "paid" | "unpaid";
  tuitionTitle?: string;
  amount?: number;
  currency?: string;
  transactionId?: string;
  paidAt?: string;
  cardBrand?: string;
  cardLast4?: string;
  studentName?: string;
};

export type SummaryResult = {
  ok: boolean;
  data?: PaymentSummaryData;
  message?: string;
};

/**
 * Creates a Stripe Checkout Session for a tuition application (student role
 * only) and returns the hosted payment URL to redirect the browser to.
 */
export async function startTuitionCheckout(input: {
  tuitionId: string;
  tuitionTitle: string;
  monthlyFee: number;
}): Promise<CheckoutResult> {
  let sessionUser:
    | {
        name?: string;
        email?: string;
        role?: string;
        accountType?: string;
      }
    | undefined;

  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    sessionUser = session?.user as typeof sessionUser;
  } catch {
    sessionUser = undefined;
  }

  if (!sessionUser?.email) {
    return { ok: false, signIn: true, message: "Please sign in as a Student to apply." };
  }

  const effectiveRole =
    sessionUser.accountType === "admin"
      ? "admin"
      : sessionUser.role || sessionUser.accountType || "student";

  if (effectiveRole !== "student") {
    return { ok: false, message: "Only students can apply for tuitions." };
  }

  try {
    const response = await fetch(`${API_BASE}/payments/checkout`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tuitionId: input.tuitionId,
        tuitionTitle: input.tuitionTitle,
        monthlyFee: input.monthlyFee,
        studentName: sessionUser.name || "Student",
        studentEmail: sessionUser.email,
      }),
      cache: "no-store",
    });

    const json = (await response.json()) as {
      ok?: boolean;
      url?: string;
      message?: string;
    };

    if (!response.ok || !json.ok || !json.url) {
      return {
        ok: false,
        message: json.message ?? "Could not start checkout.",
      };
    }

    return { ok: true, url: json.url };
  } catch {
    return {
      ok: false,
      message:
        "Could not reach backend server. Make sure mentorlagbe-server is running.",
    };
  }
}

/** Verifies a completed Stripe Checkout Session and returns its summary. */
export async function fetchPaymentSummary(
  sessionId: string
): Promise<SummaryResult> {
  if (!sessionId) {
    return { ok: false, message: "Missing payment session reference." };
  }

  try {
    const response = await fetch(
      `${API_BASE}/payments/session/${encodeURIComponent(sessionId)}`,
      { cache: "no-store" }
    );
    const json = (await response.json()) as SummaryResult;

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        message: json.message ?? "We could not verify this payment.",
      };
    }

    try {
      revalidatePath("/dashboard/student");
      revalidatePath("/dashboard/student/my-applications");
      revalidatePath("/dashboard/tutor/applicants");
    } catch {
      // Ignore revalidation errors outside request lifecycle.
    }

    return json;
  } catch {
    return {
      ok: false,
      message:
        "Could not reach backend server. Make sure mentorlagbe-server is running.",
    };
  }
}