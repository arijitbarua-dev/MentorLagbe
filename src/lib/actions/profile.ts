"use server";

import { authHeaders, getAuthTokenAndUser } from "@/lib/actions/auth-header";

const API_BASE =
  process.env.BACKEND_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:5000";

export type ProfileData = {
  id: string;
  name: string;
  email: string;
  phone: string;
  image: string;
  role: string;
  plan: string;
  school: string;
  academicLevel: string;
  createdAt?: string;
};

export type ProfileUpdateInput = {
  name: string;
  phone: string;
  image: string;
};

const SIGNED_OUT = "Please sign in to view your profile.";

function friendlyMessage(message: string | undefined, fallback: string) {
  if (!message) return fallback;
  // Backend messages are already user-facing; only pass through short ones.
  return message.length <= 160 ? message : fallback;
}

/** Loads the signed-in user's profile from the Express backend. */
export async function fetchProfile(): Promise<{
  ok: boolean;
  data?: ProfileData;
  message?: string;
}> {
  const { token } = await getAuthTokenAndUser();
  if (!token) return { ok: false, message: SIGNED_OUT };

  try {
    const response = await fetch(`${API_BASE}/users/profile`, {
      headers: { ...authHeaders(token) },
      cache: "no-store",
    });

    const json = (await response.json()) as {
      ok?: boolean;
      data?: ProfileData;
      message?: string;
    };

    if (!response.ok || !json.ok || !json.data) {
      return {
        ok: false,
        message: friendlyMessage(json.message, "Failed to load your profile."),
      };
    }

    return { ok: true, data: json.data };
  } catch {
    return {
      ok: false,
      message:
        "Could not reach the server. Make sure mentorlagbe-server is running.",
    };
  }
}

/** Saves name / phone / avatar for the signed-in user. */
export async function updateProfile(
  input: ProfileUpdateInput
): Promise<{ ok: boolean; data?: ProfileData; message?: string }> {
  const { token } = await getAuthTokenAndUser();
  if (!token) return { ok: false, message: "Please sign in to edit your profile." };

  const name = input.name.trim();
  const phone = input.phone.trim();
  const image = input.image.trim();

  if (name.length < 2) {
    return { ok: false, message: "Please enter your full name (at least 2 characters)." };
  }
  if (phone && !/^\+?[\d\s\-().]{5,20}$/.test(phone)) {
    return { ok: false, message: "Please enter a valid phone number." };
  }

  try {
    const response = await fetch(`${API_BASE}/users/profile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(token),
      },
      body: JSON.stringify({ name, phone, image }),
      cache: "no-store",
    });

    const json = (await response.json()) as {
      ok?: boolean;
      data?: ProfileData;
      message?: string;
    };

    if (!response.ok || !json.ok) {
      return {
        ok: false,
        message: friendlyMessage(json.message, "Failed to update your profile."),
      };
    }

    return { ok: true, data: json.data };
  } catch {
    return {
      ok: false,
      message:
        "Could not reach the server. Make sure mentorlagbe-server is running.",
    };
  }
}
