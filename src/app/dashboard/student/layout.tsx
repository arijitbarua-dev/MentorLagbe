import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { DashboardSideBar } from "@/app/components/DashboardSideBar";
import { DashboardTopBar } from "@/app/components/DashboardTopBar";
import { requireDashboardRole } from "@/lib/dashboard-guard";

// Auth guard reads the session per request — this segment must block.
export const instant = false;

export default async function StudentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireDashboardRole("student");

  return (
    <SidebarProvider>
      <DashboardSideBar />

      <SidebarInset className="min-w-0">
        <DashboardTopBar
          userName={user.name}
          userRole="Student"
          userImage={user.image}
        />

        <div className="flex flex-1 flex-col bg-[#f4f6fa]">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}