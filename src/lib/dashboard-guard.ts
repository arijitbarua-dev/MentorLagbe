import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { dashboardPathFor } from "@/lib/dashboard";

/**
 * Server-side guard for the dashboard layouts: signed-out visitors go to the
 * sign-in page, and signed-in users whose role doesn't match the layout are
 * forwarded to their own dashboard instead.
 */
export async function requireDashboardRole(
  expected: "student" | "tutor" | "admin"
): Promise<{ name?: string; email?: string; image?: string; role: "student" | "tutor" | "admin" }> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) redirect("/sign-in");

  const userObj = session.user as {
    name?: string;
    email?: string;
    image?: string;
    role?: string;
    accountType?: string;
  };
  const rawRole =
    userObj.accountType === "admin" ? "admin" : userObj.role || "student";
  // Normalise anything unexpected to "student" so the redirect can never loop.
  const role = rawRole === "admin" || rawRole === "tutor" ? rawRole : "student";

  if (role !== expected) redirect(dashboardPathFor(role));

  return {
    name: userObj.name,
    email: userObj.email,
    image: userObj.image,
    role,
  };
}
