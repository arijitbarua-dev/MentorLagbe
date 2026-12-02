import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type DashboardStatCardProps = {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  badge?: ReactNode;
  icon: ReactNode;
  iconClassName?: string;
  /** Dark gradient variant (e.g. the Stripe revenue card). */
  dark?: boolean;
};

/**
 * Reusable dashboard stats card used across the student / tutor / admin
 * dashboards (Overview + management routes).
 */
export function DashboardStatCard({
  label,
  value,
  sub,
  badge,
  icon,
  iconClassName,
  dark = false,
}: DashboardStatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]",
        dark
          ? "border-[#155843] bg-gradient-to-br from-[#0b3d2c] to-[#12493a]"
          : "border-slate-200/80 bg-white"
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg",
            dark ? "bg-white/10" : iconClassName
          )}
        >
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={cn(
              "text-[11px] font-semibold uppercase tracking-[0.06em]",
              dark ? "text-[#9fe3c6]" : "text-slate-500"
            )}
          >
            {label}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "text-2xl font-bold tracking-tight",
                dark ? "text-white" : "text-[#101a30]"
              )}
            >
              {value}
            </span>
            {badge}
          </div>

          {sub && (
            <p
              className={cn(
                "mt-1 text-xs leading-relaxed",
                dark ? "text-[#b5e6d0]" : "text-slate-500"
              )}
            >
              {sub}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}