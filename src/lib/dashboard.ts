/** Maps a user role to its dashboard route. Unknown roles fall back to the student dashboard. */
export function dashboardPathFor(role?: string | null): string {
  switch (role) {
    case "admin":
      return "/dashboard/admin";
    case "tutor":
      return "/dashboard/tutor";
    default:
      return "/dashboard/student";
  }
}
