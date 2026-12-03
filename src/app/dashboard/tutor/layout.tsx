import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import { DashboardSideBar } from "@/app/components/DashboardSideBar";
import { DashboardTopBar } from "@/app/components/DashboardTopBar";
import { TutorProvider } from "@/app/components/TutorStore";

export default function TutorDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DashboardSideBar />

      <SidebarInset className="min-w-0">
        <DashboardTopBar />

        <TutorProvider>
          <div className="flex flex-1 flex-col bg-[#f4f6fa]">{children}</div>
        </TutorProvider>
      </SidebarInset>
    </SidebarProvider>
  );
}
