import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export async function getAuthTokenAndUser() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });
    const token = (session?.session as { token?: string } | undefined)?.token;
    const user = session?.user as
      | {
          name?: string;
          email?: string;
          role?: string;
          accountType?: string;
          school?: string;
        }
      | undefined;

    return { token, user };
  } catch {
    return { token: undefined, user: undefined };
  }
}

export function authHeaders(token?: string): Record<string, string> {
  return token ? { Authorization: `Bearer ${token}` } : {};
}