"use server";

import { headers } from "next/headers";
import { isAPIError } from "better-auth/api";

import { auth } from "@/lib/auth";

/** Result returned to the auth forms by the actions below. */
export type AuthFormResult = {
  ok: boolean;
  /** User-facing message when `ok` is false. */
  message?: string;
  /** The signed-in user's role when `ok` is true. */
  role?: string;
};

type SignUpInput = {
  fullName: string;
  email: string;
  password: string;
  accountType: "student" | "tutor";
  academicLevel?: string;
  school?: string;
};

type SignInInput = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

/** Turns better-auth API errors into friendly, non-technical messages. */
function authErrorMessage(error: unknown): string {
  if (isAPIError(error)) {
    const code = (error.body as { code?: string } | undefined)?.code;
    if (code === "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL") {
      return "An account with this email already exists. Please sign in instead.";
    }
    if (code === "INVALID_EMAIL_OR_PASSWORD") {
      return "Incorrect email or password.";
    }
    if (error.message) return error.message;
  }
  return "Something went wrong. Please try again.";
}

/**
 * Creates an account from the sign-up form. The role is derived server-side
 * from `accountType` (see the database hook in `lib/auth.ts`) and the plan
 * defaults to "free", so neither can be set by the client.
 */
export async function signUpUser(input: SignUpInput): Promise<AuthFormResult> {
  try {
    const accountType = input.accountType === "tutor" ? "tutor" : "student";
    const academicLevel = input.academicLevel?.trim();
    const school = input.school?.trim();

    await auth.api.signUpEmail({
      headers: await headers(),
      body: {
        name: input.fullName.trim(),
        email: input.email.trim(),
        password: input.password,
        accountType,
        ...(academicLevel ? { academicLevel } : {}),
        ...(school ? { school } : {}),
      },
    });

    // The caller redirects to the sign-in page; the role is needed only after
    // sign-in, so nothing else is returned here.
    return { ok: true };
  } catch (error) {
    return { ok: false, message: authErrorMessage(error) };
  }
}

/** Validates credentials against the database and returns the user's role. */
export async function signInUser(input: SignInInput): Promise<AuthFormResult> {
  try {
    const result = await auth.api.signInEmail({
      headers: await headers(),
      body: {
        email: input.email.trim(),
        password: input.password,
        rememberMe: input.rememberMe ?? true,
      },
    });

    const userObj = result.user as { role?: string; accountType?: string };
    const role = userObj.accountType === "admin" ? "admin" : userObj.role;
    return { ok: true, role };
  } catch (error) {
    return { ok: false, message: authErrorMessage(error) };
  }
}

/** Tries to read the signed-in user’s profile from the session. */
export async function getSessionUser() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: (session.user as { role?: string }).role ?? "student",
  };
}