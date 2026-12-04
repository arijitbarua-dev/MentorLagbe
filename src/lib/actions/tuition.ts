"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";

const API_BASE =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:5000";

export type DbTuitionStatus = "pending" | "approved" | "rejected";

export type DbTuition = {
  id: string;
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: string;
  location: string;
  timing?: string;
  monthlyFee: number;
  feeType?: "fixed" | "negotiable";
  daysPerWeek: number;
  bannerImage?: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  approvalStatus: DbTuitionStatus;
  isActive: boolean;
  createdAt: string;
};

export type CreateTuitionInput = {
  title: string;
  subject: string;
  classLevel: string;
  mode: string;
  location: string;
  timing?: string;
  monthlyFee: number;
  feeType?: "fixed" | "negotiable";
  daysPerWeek: number;
  bannerImage?: string;
  description: string;
};

/** Sends a new tuition post from the tutor form to the Express/MongoDB backend. */
export async function createTuitionPost(input: CreateTuitionInput): Promise<{
  ok: boolean;
  data?: DbTuition;
  message?: string;
}> {
  let tutorName = "Verified Tutor";
  let tutorEmail = "";

  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    tutorName = session?.user?.name || "Verified Tutor";
    tutorEmail = session?.user?.email || "";
    if (!tutorEmail) {
      console.warn("createTuitionPost: session returned no user email");
    }
  } catch (err) {
    // Fall back to default tutor metadata if session lookup fails.
    console.error(
      "createTuitionPost: session lookup failed:",
      err instanceof Error ? err.message : err
    );
  }

  try {
    const response = await fetch(`${API_BASE}/tutions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...input,
        tutorName,
        tutorEmail,
      }),
      cache: "no-store",
    });

    const json = (await response.json()) as {
      ok?: boolean;
      data?: DbTuition;
      message?: string;
    };

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        message: json.message ?? "Failed to save tuition post.",
      };
    }

    try {
      revalidatePath("/dashboard/admin/tutions");
    } catch {
      // Ignore revalidation errors in non-request contexts.
    }

    return { ok: true, data: json.data };
  } catch (err) {
    const detail = err instanceof Error ? err.message : "Unknown network error";
    console.error("createTuitionPost error:", detail);
    return {
      ok: false,
      message: `Could not reach backend server (${detail}). Make sure mentorlagbe-server is running on port 5000.`,
    };
  }
}

/** Fetches tuitions from the backend, optionally filtered by approvalStatus. */
export async function fetchTutions(
  status?: DbTuitionStatus
): Promise<DbTuition[]> {
  try {
    const qs = status ? `?status=${encodeURIComponent(status)}` : "";
    const response = await fetch(`${API_BASE}/tutions${qs}`, {
      cache: "no-store",
    });
    if (!response.ok) return [];
    const json = (await response.json()) as { ok?: boolean; data?: DbTuition[] };
    return json.ok && Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

/** Fetches a single tuition post by MongoDB ID. */
export async function fetchTutionById(id: string): Promise<DbTuition | null> {
  try {
    const response = await fetch(`${API_BASE}/tutions/${encodeURIComponent(id)}`, {
      cache: "no-store",
    });
    if (!response.ok) return null;
    const json = (await response.json()) as { ok?: boolean; data?: DbTuition };
    return json.ok && json.data ? json.data : null;
  } catch {
    return null;
  }
}

export type DbUser = {
  id: string;
  name: string;
  email: string;
  role: "student" | "tutor" | "admin";
  plan: "Free" | "Pro";
  school?: string;
  createdAt: string;
};

/** Fetches registered users from the backend MongoDB `user` collection. */
export async function fetchAllUsers(): Promise<DbUser[]> {
  try {
    const response = await fetch(`${API_BASE}/users`, { cache: "no-store" });
    if (!response.ok) return [];
    const json = (await response.json()) as { ok?: boolean; data?: DbUser[] };
    return json.ok && Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

/** Updates a tuition's approvalStatus (approved / rejected / pending) in MongoDB. */
export async function updateTutionApprovalStatus(
  id: string,
  approvalStatus: DbTuitionStatus
): Promise<{ ok: boolean; data?: DbTuition; message?: string }> {
  try {
    const response = await fetch(
      `${API_BASE}/tutions/${encodeURIComponent(id)}/status`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approvalStatus }),
        cache: "no-store",
      }
    );
    const json = (await response.json()) as {
      ok?: boolean;
      data?: DbTuition;
      message?: string;
    };

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        message: json.message ?? "Failed to update tuition status.",
      };
    }

    revalidatePath("/tutions");
    revalidatePath(`/tutions/${id}`);
    revalidatePath("/dashboard/admin/tutions");
    return { ok: true, data: json.data };
  } catch {
    return { ok: false, message: "Could not reach backend server." };
  }
}