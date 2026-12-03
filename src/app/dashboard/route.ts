import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { dashboardPathFor } from "@/lib/dashboard";

/**
 * Landing route for post-authentication flows (the Google OAuth `callbackURL`)
 * and direct visits to /dashboard. Reads the session and forwards the visitor
 * to the dashboard that matches their role — student, tutor or admin.
 */
export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
    // This is a bounce page: no need to extend the session on the way past.
    query: { disableRefresh: true },
  });

  if (!session) redirect("/sign-in");
  const userObj = session.user as { role?: string; accountType?: string };
  const role = userObj.accountType === "admin" ? "admin" : userObj.role;
  redirect(dashboardPathFor(role));
}