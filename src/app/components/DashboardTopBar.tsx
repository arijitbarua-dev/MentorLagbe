import { Bell, ChevronDown, Moon, Search } from "lucide-react";

import { SidebarTrigger } from "@/components/ui/sidebar";

type DashboardTopBarProps = {
  userName?: string;
  userRole?: string;
  userInitials?: string;
  searchPlaceholder?: string;
};

export function DashboardTopBar({
  userName = "Tahmid Rahman",
  userRole = "Student",
  userInitials = "TR",
  searchPlaceholder = "Search tuitions, mentors, or subjects...",
}: DashboardTopBarProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
      {/* Mobile sidebar toggle */}
      <SidebarTrigger className="shrink-0 text-slate-600 md:hidden" />

      {/* Search */}
      <div className="relative hidden min-w-0 flex-1 sm:block sm:max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          placeholder={searchPlaceholder}
          className="h-10 w-full rounded-lg border border-slate-200 bg-[#f6f7fb] pr-4 pl-9 text-sm text-[#26334a] shadow-none outline-none placeholder:text-[#8993a5] focus:border-[#0b3d2c]/30 focus:bg-white"
        />
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex size-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100"
        >
          <Bell className="size-5" />
          <span className="absolute -top-0.5 -right-0.5 flex min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
            2
          </span>
        </button>

        {/* Theme toggle placeholder */}
        <button
          type="button"
          aria-label="Toggle dark mode"
          className="flex size-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100"
        >
          <Moon className="size-5" />
        </button>

        <div className="mx-1 hidden h-8 w-px bg-slate-200 sm:block" />

        {/* User chip */}
        <button
          type="button"
          className="flex items-center gap-2.5 rounded-lg py-1.5 pr-2 pl-1.5 transition-colors hover:bg-slate-100"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#0b3d2c] text-xs font-bold text-white">
            {userInitials}
          </span>

          <span className="hidden text-left sm:block">
            <span className="block text-[13px] leading-tight font-semibold text-[#101a30]">
              {userName}
            </span>
            <span className="block text-[11px] leading-tight text-[#0f7a5f]">
              {userRole}
            </span>
          </span>

          <ChevronDown className="hidden size-4 text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}