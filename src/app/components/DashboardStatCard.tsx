import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type DashboardStatCardProps = {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  badge?: ReactNode;
  icon: ReactNode;
  iconClassName?: string;
};

/**
 * Reusable dashboard stats card used across the student dashboard
 * (Overview + My Applications routes).
 */
export function DashboardStatCard({
  label,
  value,
  sub,
  badge,
  icon,
  iconClassName,
}: DashboardStatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg",
            iconClassName
          )}
        >
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
            {label}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-[#101a30]">
              {value}
            </span>
            {badge}
          </div>

          {sub && (
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              {sub}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}