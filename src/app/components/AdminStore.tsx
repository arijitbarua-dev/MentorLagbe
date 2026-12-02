"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { authClient } from "@/lib/auth-client";

import {
  adminTuitions,
  adminUsers,
  platformStats,
  type AdminTuition,
  type AdminUser,
  type PlatformStats,
  type TuitionApprovalStatus,
  type UserRole,
} from "./adminData";

type AdminStoreValue = {
  users: AdminUser[];
  tuitions: AdminTuition[];
  stats: PlatformStats;
  /** Optimistic role update + best-effort BetterAuth Admin plugin call. */
  setRole: (id: string, role: UserRole) => void;
  /** Moves a listing between approval buckets (approve / reject / re-decide). */
  setTuitionStatus: (id: string, status: TuitionApprovalStatus) => void;
};

const AdminStoreContext = createContext<AdminStoreValue | null>(null);

/**
 * Shared dashboard state for the admin routes
 * (Overview / User Management / Tuition Approval / Transactions).
 * Stat buckets move live whenever a moderation or role action happens.
 */
export function AdminProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<AdminUser[]>(adminUsers);
  const [tuitions, setTuitions] = useState<AdminTuition[]>(adminTuitions);
  const [stats, setStats] = useState<PlatformStats>(platformStats);

  const setRole = useCallback(
    (id: string, role: UserRole) => {
      const user = users.find((item) => item.id === id);
      if (!user || user.role === role) return;

      const previousRole = user.role;

      // Move the user between platform role buckets (totals stay constant).
      setStats((current) => {
        const next = { ...current };
        if (previousRole === "student") next.students -= 1;
        if (previousRole === "tutor") next.tutors -= 1;
        if (previousRole === "admin") next.admins -= 1;
        if (role === "student") next.students += 1;
        if (role === "tutor") next.tutors += 1;
        if (role === "admin") next.admins += 1;
        return next;
      });

      setUsers((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, role } : item
        )
      );

      // Best-effort server sync via the BetterAuth Admin plugin —
      // only when a live session exists (silent in the demo / signed-out state).
      void (async () => {
        try {
          const { data: session } = await authClient.getSession();
          if (!session?.user) return;
          await authClient.admin.setRole({ userId: id, role });
        } catch {
          // No live auth session — the optimistic local update already applied.
        }
      })();
    },
    [users]
  );

  const setTuitionStatus = useCallback(
    (id: string, status: TuitionApprovalStatus) => {
      const tuition = tuitions.find((item) => item.id === id);
      if (!tuition || tuition.approvalStatus === status) return;

      const previousStatus = tuition.approvalStatus;

      // Shift the platform moderation buckets by the decision delta.
      setStats((current) => {
        const next = { ...current };
        if (previousStatus === "pending") next.pendingTuitions -= 1;
        if (previousStatus === "approved") next.approvedTuitions -= 1;
        if (previousStatus === "rejected") next.rejectedTuitions -= 1;
        if (status === "pending") next.pendingTuitions += 1;
        if (status === "approved") next.approvedTuitions += 1;
        if (status === "rejected") next.rejectedTuitions += 1;
        return next;
      });

      setTuitions((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, approvalStatus: status } : item
        )
      );
    },
    [tuitions]
  );

  const value = useMemo<AdminStoreValue>(
    () => ({ users, tuitions, stats, setRole, setTuitionStatus }),
    [users, tuitions, stats, setRole, setTuitionStatus]
  );

  return (
    <AdminStoreContext.Provider value={value}>
      {children}
    </AdminStoreContext.Provider>
  );
}

export function useAdminStore(): AdminStoreValue {
  const store = useContext(AdminStoreContext);

  if (!store) {
    throw new Error("useAdminStore must be used within an AdminProvider");
  }

  return store;
}
