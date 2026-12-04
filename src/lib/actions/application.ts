"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

import { auth } from "@/lib/auth";

const API_BASE = process.env.NEXT_PUBLIC_API_URL

export type DbApplicationStatus = "pending" | "accepted" | "rejected";

export type DbApplication = {
  id: string;
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  classLevel: string;
  monthlyFee: number;
  tutorName: string;
  tutorEmail: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  studentCollege?: string;
  preferredSchedule: string;
  studentNote: string;
  status: DbApplicationStatus;
  appliedAt: string;
};

export type SubmitApplicationInput = {
  tuitionId: string;
  tuitionTitle: string;
  subject: string;
  classLevel: string;
  monthlyFee: number;
  tutorName: string;
  tutorEmail: string;
  studentPhone: string;
  preferredSchedule: string;
  studentNote: string;
};

/** Submits a student application for a tuition post (student role only). */
export async function submitTuitionApplication(
  input: SubmitApplicationInput
): Promise<{ ok: boolean; data?: DbApplication; message?: string }> {
  let sessionUser:
    | {
        name?: string;
        email?: string;
        role?: string;
        accountType?: string;
        school?: string;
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
    return { ok: false, message: "Please sign in as a Student to apply." };
  }

  const effectiveRole =
    sessionUser.accountType === "admin"
      ? "admin"
      : sessionUser.role || sessionUser.accountType || "student";

  if (effectiveRole !== "student") {
    return {
      ok: false,
      message: "Only students can apply for tuitions.",
    };
  }

  try {
    const response = await fetch(`${API_BASE}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...input,
        studentName: sessionUser.name || "Student",
        studentEmail: sessionUser.email,
        studentCollege: sessionUser.school || "",
      }),
      cache: "no-store",
    });

    const json = (await response.json()) as {
      ok?: boolean;
      data?: DbApplication;
      message?: string;
    };

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        message: json.message ?? "Failed to submit application.",
      };
    }

    try {
      revalidatePath("/dashboard/student");
      revalidatePath("/dashboard/student/my-applications");
      revalidatePath("/dashboard/tutor");
      revalidatePath("/dashboard/tutor/applicants");
    } catch {
      // Ignore revalidation errors outside request lifecycle.
    }

    return { ok: true, data: json.data };
  } catch {
    return {
      ok: false,
      message: "Could not reach backend server. Make sure mentorlagbe-server is running.",
    };
  }
}

/** Fetches all applications for the logged-in tutor's tuitions. */
export async function fetchTutorApplications(): Promise<DbApplication[]> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    const email = session?.user?.email;
    if (!email) return [];

    const response = await fetch(
      `${API_BASE}/applications?tutorEmail=${encodeURIComponent(email)}`,
      { cache: "no-store" }
    );
    if (!response.ok) return [];
    const json = (await response.json()) as {
      ok?: boolean;
      data?: DbApplication[];
    };
    return json.ok && Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

/** Fetches all applications submitted by the logged-in student. */
export async function fetchStudentApplications(): Promise<DbApplication[]> {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    const email = session?.user?.email;
    if (!email) return [];

    const response = await fetch(
      `${API_BASE}/applications?studentEmail=${encodeURIComponent(email)}`,
      { cache: "no-store" }
    );
    if (!response.ok) return [];
    const json = (await response.json()) as {
      ok?: boolean;
      data?: DbApplication[];
    };
    return json.ok && Array.isArray(json.data) ? json.data : [];
  } catch {
    return [];
  }
}

/** Updates an application's status (accepted / rejected / pending) by the tutor. */
export async function updateApplicationStatus(
  id: string,
  status: DbApplicationStatus
): Promise<{ ok: boolean; data?: DbApplication; message?: string }> {
  try {
    const response = await fetch(
      `${API_BASE}/applications/${encodeURIComponent(id)}/status`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
        cache: "no-store",
      }
    );
    const json = (await response.json()) as {
      ok?: boolean;
      data?: DbApplication;
      message?: string;
    };

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        message: json.message ?? "Failed to update application status.",
      };
    }

    try {
      revalidatePath("/dashboard/tutor");
      revalidatePath("/dashboard/tutor/applicants");
      revalidatePath("/dashboard/student");
      revalidatePath("/dashboard/student/my-applications");
    } catch {
      // Ignore revalidation errors.
    }

    return { ok: true, data: json.data };
  } catch {
    return { ok: false, message: "Could not reach backend server." };
  }
}

/** Cancels (deletes) a pending application for the logged-in student. */
export async function cancelStudentApplication(
  id: string
): Promise<{ ok: boolean; message?: string }> {
  try {
    const response = await fetch(
      `${API_BASE}/applications/${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        cache: "no-store",
      }
    );
    const json = (await response.json()) as { ok?: boolean; message?: string };
    if (!response.ok || !json.ok) {
      return { ok: false, message: json.message ?? "Failed to cancel application." };
    }

    try {
      revalidatePath("/dashboard/student");
      revalidatePath("/dashboard/student/my-applications");
      revalidatePath("/dashboard/tutor/applicants");
    } catch {
      // Ignore revalidation errors.
    }

    return { ok: true };
  } catch {
    return { ok: false, message: "Could not reach backend server." };
  }
}