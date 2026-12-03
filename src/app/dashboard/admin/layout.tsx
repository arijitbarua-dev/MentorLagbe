import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { DashboardSideBar } from "@/app/components/DashboardSideBar";
import { DashboardTopBar } from "@/app/components/DashboardTopBar";
import { AdminProvider } from "@/app/components/AdminStore";

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DashboardSideBar />

      <SidebarInset className="min-w-0">
        <DashboardTopBar searchPlaceholder="Search users, tuitions, or transactions..." />

        <AdminProvider>
          <div className="flex flex-1 flex-col bg-[#f4f6fa]">{children}</div>
        </AdminProvider>
      </SidebarInset>
    </SidebarProvider>
  );
}