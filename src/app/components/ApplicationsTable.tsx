"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "motion/react";
import {
  CheckCircle2,
  Clock3,
  Mail,
  XCircle,
} from "lucide-react";

import { cn } from "@/lib/utils";

import type { StudentApplication } from "./studentData";

type ApplicationsTableProps = {
  applications: StudentApplication[];
  /** Adds the STATUS column (My Applications route). */
  showStatus?: boolean;
  /** Renders the Cancel action for pending rows (My Applications route). */
  onCancel?: (id: string) => void;
};

const statusStyles: Record<
  StudentApplication["status"],
  { label: string; className: string; Icon: typeof CheckCircle2 }
> = {
  accepted: {
    label: "Accepted",
    className: "bg-[#d9f6eb] text-[#075b43]",
    Icon: CheckCircle2,
  },
  pending: {
    label: "Pending",
    className: "bg-[#fff1dd] text-[#b45309]",
    Icon: Clock3,
  },
  rejected: {
    label: "Rejected",
    className: "bg-[#ffe4e6] text-[#be123c]",
    Icon: XCircle,
  },
};

const avatarStyles = [
  "bg-[#d9f6eb] text-[#075b43]",
  "bg-[#ffe9d6] text-[#c2410c]",
  "bg-[#e7f0ff] text-[#2563eb]",
  "bg-[#efe7ff] text-[#7c3aed]",
];

function StatusBadge({ status }: { status: StudentApplication["status"] }) {
  const { label, className, Icon } = statusStyles[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        className
      )}
    >
      <Icon className="size-3.5" />
      {label}
    </span>
  );
}

export function ApplicationsTable({
  applications,
  showStatus = false,
  onCancel,
}: ApplicationsTableProps) {
  const [confirmId, setConfirmId] = useState<string | null>(null);

  // Auto-dismiss the confirm state so the row reverts to the normal "Cancel" button.
  useEffect(() => {
    if (!confirmId) return;
    const timer = setTimeout(() => setConfirmId(null), 4000);
    return () => clearTimeout(timer);
  }, [confirmId]);

  if (applications.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <p className="text-sm font-medium text-slate-600">
          No tuition applications found.
        </p>
        <p className="mt-1 text-xs text-slate-500">
          Browse approved tuitions and apply to start tracking your status here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="overflow-x-auto">
        <table
          className={cn(
            "w-full border-collapse text-left",
            showStatus ? "min-w-[900px]" : "min-w-[700px]"
          )}
        >
          <thead>
            <tr className="bg-[#f8f9fc]">
              <th className="w-[30%] min-w-[260px] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                Tuition Title & Mentor
              </th>
              <th className="w-[18%] min-w-[170px] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                Subject & Level
              </th>
              <th className="w-[110px] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                Monthly Fee
              </th>
              <th className="w-[120px] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                Applied Date
              </th>
              {showStatus && (
                <th className="w-[130px] px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                  Status
                </th>
              )}
              {onCancel && (
                <th className="w-[120px] px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                  Action
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            <AnimatePresence initial={false}>
              {applications.map((application, index) => {
                const isConfirming = confirmId === application.id;
                const canCancel =
                  onCancel && application.status === "pending";

                return (
                  <motion.tr
                    key={application.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="border-t border-slate-100 align-top transition-colors hover:bg-slate-50/70"
                  >
                    {/* Title & Mentor */}
                    <td className="px-4 py-4">
                      <div className="flex items-start gap-3">
                        <span
                          className={cn(
                            "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-bold",
                            avatarStyles[index % avatarStyles.length]
                          )}
                        >
                          {application.mentor.image ? (
                            <img
                              src={application.mentor.image}
                              alt={application.mentor.name}
                              className="size-full object-cover"
                            />
                          ) : (
                            application.mentor.initials
                          )}
                        </span>

                        <div className="min-w-0">
                          <p className="text-sm font-bold leading-snug text-[#17233d]">
                            {application.title}
                          </p>

                          <div className="mt-1.5 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-medium text-slate-600">
                              {application.mentor.name}
                            </span>
                            <span className="rounded-md bg-[#eef1ff] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#4a5bb8]">
                              Teacher
                            </span>
                          </div>

                          <p className="mt-1 flex items-center gap-1.5 text-xs break-words text-slate-500">
                            <Mail className="size-3.5 shrink-0" />
                            {application.mentor.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Subject & Level */}
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-md border border-[#dfe4ff] bg-[#f4f6ff] px-2 py-1 text-xs font-medium text-[#4a5bb8]">
                          {application.level}
                        </span>
                        <span className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600">
                          {application.subject}
                        </span>
                      </div>
                    </td>

                    {/* Monthly Fee */}
                    <td className="px-4 py-4">
                      <p className="text-sm font-bold text-[#17233d]">
                        BDT {application.fee.toLocaleString("en-US")}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">/month</p>
                    </td>

                    {/* Applied Date */}
                    <td className="px-4 py-4">
                      <p className="text-sm font-medium text-[#17233d]">
                        {application.appliedDate}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {application.appliedTime}
                      </p>
                    </td>

                    {/* Status */}
                    {showStatus && (
                      <td className="px-4 py-4">
                        <StatusBadge status={application.status} />
                      </td>
                    )}

                    {/* Action (pending only) */}
                    {onCancel && (
                      <td className="px-4 py-4 text-right">
                        {canCancel ? (
                          isConfirming ? (
                            <button
                              type="button"
                              onClick={() => {
                                setConfirmId(null);
                                onCancel(application.id);
                              }}
                              className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
                            >
                              Confirm cancel
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmId(application.id)}
                              className="rounded-md border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                            >
                              Cancel
                            </button>
                          )
                        ) : (
                          <span className="text-xs text-slate-400">
                            {application.status === "accepted"
                              ? "Enrolled"
                              : "Closed"}
                          </span>
                        )}
                      </td>
                    )}
                  </motion.tr>
                );
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {showStatus && (
        <div className="border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
          Showing {applications.length} application
          {applications.length === 1 ? "" : "s"}
        </div>
      )}
    </div>
  );
}