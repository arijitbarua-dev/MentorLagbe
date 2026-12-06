"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import {
  Bookmark,
  ClipboardList,
  CreditCard,
  LayoutDashboard,
  LogOut,
  SquarePen,
  Users,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";

import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const studentNavItems = [
  {
    name: "Overview",
    href: "/dashboard/student",
    icon: LayoutDashboard,
  },
  {
    name: "My Applications",
    href: "/dashboard/student/my-applications",
    icon: ClipboardList,
  },
  {
    name: "Saved Tuitions",
    href: "/dashboard/student/saved-tuitions",
    icon: Bookmark,
  },
];

const tutorNavItems = [
  {
    name: "Overview",
    href: "/dashboard/tutor",
    icon: LayoutDashboard,
  },
  {
    name: "Post Tuition",
    href: "/dashboard/tutor/post-tuition",
    icon: SquarePen,
  },
  {
    name: "My Tuitions",
    href: "/dashboard/tutor/my-tuitions",
    icon: ClipboardList,
  },
  {
    name: "Applicants",
    href: "/dashboard/tutor/applicants",
    icon: Users,
  },
];

const adminNavItems = [
  {
    name: "Admin Overview",
    href: "/dashboard/admin",
    icon: LayoutDashboard,
  },
  {
    name: "User Management",
    href: "/dashboard/admin/users",
    icon: Users,
  },
  {
    name: "Tuitions",
    href: "/dashboard/admin/tutions",
    icon: ClipboardList,
  },
  {
    name: "Transactions",
    href: "/dashboard/admin/transactions",
    icon: CreditCard,
  },
];

export function DashboardSideBar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const userPlan =
    (session?.user as { plan?: string } | undefined)?.plan === "pro"
      ? "PRO"
      : "FREE";

  const isAdmin = pathname.startsWith("/dashboard/admin");
  const isTutor = !isAdmin && pathname.startsWith("/dashboard/tutor");
  const navItems = isAdmin
    ? adminNavItems
    : isTutor
      ? tutorNavItems
      : studentNavItems;
  const badge = isAdmin ? "ADMIN" : userPlan;
  const groupLabel = isAdmin
    ? "Administration"
    : isTutor
      ? "Tutor Hub"
      : "Main Menu";

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/sign-in");
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-lg px-2 py-1.5"
        >
          <Image
            src="/images/logo.png"
            alt="MentorLagbe Logo"
            width={30}
            height={30}
            priority
            className="size-[30px] shrink-0 object-contain"
          />

          <span className="text-[15px] font-bold tracking-tight text-[#003D2C]">
            MentorLagbe
          </span>

          <span
            className={cn(
              "rounded-md px-1.5 py-0.5 text-[9px] font-bold tracking-wide uppercase",
              isAdmin
                ? "bg-[#0b3d2c] text-white"
                : "bg-[#d9f6eb] text-[#075b43]"
            )}
          >
            {badge}
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-semibold tracking-[0.08em] uppercase">
            {groupLabel}
          </SidebarGroupLabel>

          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive = pathname === item.href;

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={isActive}
                      tooltip={item.name}
                      className={cn(
                        "h-9 rounded-lg text-slate-600",
                        isActive &&
                          "data-active:bg-[#0b3d2c] data-active:text-white data-active:font-semibold data-active:hover:bg-[#0b3d2c] data-active:hover:text-white"
                      )}
                    >
                      <item.icon />
                      <span>{item.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              render={<button type="button" onClick={handleSignOut} />}
              tooltip="Sign out"
              className="h-9 rounded-lg text-slate-600 hover:text-red-600"
            >
              <LogOut />
              <span>Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}