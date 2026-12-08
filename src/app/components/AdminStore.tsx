"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { authClient } from "@/lib/auth-client";
import {
  fetchAllUsers,
  fetchTutions,
  updateTutionApprovalStatus,
  type DbTuition,
  type DbUser,
} from "@/lib/actions/tuition";
import { fetchPayments, type DbPayment } from "@/lib/actions/payment";

import {
  adminTuitions,
  adminUsers,
  emptyPlatformStats,
  type AdminTuition,
  type AdminUser,
  type PlatformStats,
  type StripeSubscription,
  type StripeTransaction,
  type TransactionStatus,
  type TuitionApprovalStatus,
  type UserRole,
} from "./adminData";

type AdminStoreValue = {
  users: AdminUser[];
  tuitions: AdminTuition[];
  /** All Stripe payments from the backend, newest first. */
  payments: StripeTransaction[];
  /** False until the first payments fetch settles. */
  paymentsLoaded: boolean;
  /** Active Pro subscriptions derived from succeeded plan payments. */
  subscriptions: StripeSubscription[];
  stats: PlatformStats;
  /** Optimistic role update + best-effort BetterAuth Admin plugin call. */
  setRole: (id: string, role: UserRole) => void;
  /** Moves a listing between approval buckets (approve / reject / re-decide). */
  setTuitionStatus: (id: string, status: TuitionApprovalStatus) => void;
};

const AdminStoreContext = createContext<AdminStoreValue | null>(null);

function mapDbToAdminUser(u: DbUser): AdminUser {
  const initials =
    u.name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "U";

  const joinedAt = new Date(Date.parse(u.createdAt) || Date.now()).toLocaleDateString(
    "en-GB",
    { day: "2-digit", month: "short", year: "numeric" }
  );

  return {
    id: u.id,
    name: u.name,
    email: u.email,
    image: u.image || "",
    role: u.role,
    status: "active",
    plan: u.plan,
    joinedAt,
    initials,
    location: u.school || "Bangladesh",
  };
}

function mapDbToAdminTuition(doc: DbTuition): AdminTuition {
  const modeNormalized = doc.mode.toLowerCase();
  const mode: AdminTuition["mode"] =
    modeNormalized === "online"
      ? "online"
      : modeNormalized === "hybrid"
        ? "hybrid"
        : "in-person";
  const createdMs = Date.parse(doc.createdAt) || Date.now();
  const formattedDate = new Date(createdMs).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return {
    id: doc.id,
    title: doc.title,
    subject: doc.subject,
    classLevel: doc.classLevel,
    mode,
    location: doc.location || (mode === "online" ? "Online" : "Dhaka"),
    fee: Number(doc.monthlyFee) || 0,
    daysPerWeek: Number(doc.daysPerWeek) || 3,
    tutorName: doc.tutorName || "Verified Tutor",
    tutorEmail: doc.tutorEmail || "",
    submittedAgo:
      doc.approvalStatus === "approved"
        ? "Approved"
        : doc.approvalStatus === "rejected"
          ? "Rejected"
          : "Pending review",
    submittedOn: formattedDate,
    sortKey: createdMs,
    approvalStatus: doc.approvalStatus,
  };
}

/** Maps a backend payment record to the transactions table row shape. */
function mapDbToTransaction(p: DbPayment): StripeTransaction {
  const when = new Date(Date.parse(p.date) || Date.now());
  const amount = Math.round(p.amount) / 100; // paisa → BDT
  const status: TransactionStatus =
    p.status === "succeeded" || p.status === "refunded" || p.status === "failed"
      ? p.status
      : "pending";
  const role: UserRole =
    p.role === "tutor" || p.role === "admin" ? p.role : "student";
  // Local calendar date so filters/ranges match the displayed timestamp.
  const dateISO = [
    when.getFullYear(),
    String(when.getMonth() + 1).padStart(2, "0"),
    String(when.getDate()).padStart(2, "0"),
  ].join("-");

  return {
    id: p.id,
    userName: p.userName || "User",
    email: p.email,
    role,
    planName: p.planName,
    amount,
    transactionId: p.transactionId,
    paymentDate: when.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    dateISO,
    status,
  };
}

/** Active Pro subscriptions derived from succeeded plan payments. */
function computeSubscriptions(payments: DbPayment[]): StripeSubscription[] {
  return payments
    .filter((p) => p.type === "plan" && p.status === "succeeded")
    .map((p) => ({
      id: p.id,
      userName: p.userName || "User",
      email: p.email,
      planName: p.planName || "Pro Monthly",
      amount: Math.round(p.amount) / 100,
      interval: "month" as const,
      status: "active" as const,
      activatedOn: new Date(Date.parse(p.date) || Date.now()).toLocaleDateString(
        "en-GB",
        { day: "2-digit", month: "short", year: "numeric" }
      ),
    }));
}

function computeStats(
  users: AdminUser[],
  tuitions: AdminTuition[],
  payments: DbPayment[]
): PlatformStats {
  const students = users.filter((u) => u.role === "student").length;
  const tutors = users.filter((u) => u.role === "tutor").length;
  const admins = users.filter((u) => u.role === "admin").length;
  const pendingTuitions = tuitions.filter(
    (t) => t.approvalStatus === "pending"
  ).length;
  const approvedTuitions = tuitions.filter(
    (t) => t.approvalStatus === "approved"
  ).length;
  const rejectedTuitions = tuitions.filter(
    (t) => t.approvalStatus === "rejected"
  ).length;

  return {
    totalUsers: users.length,
    students,
    tutors,
    admins,
    verifiedTutors: tutors,
    pendingTuitions,
    approvedTuitions,
    rejectedTuitions,
    totalTuitions: tuitions.length,
    stripeRevenue: payments
      .filter((p) => p.status === "succeeded")
      .reduce((total, p) => total + Math.round(p.amount) / 100, 0),
    activeSubscriptions: users.filter((u) => u.plan === "Pro").length,
  };
}

/**
 * Shared dashboard state for the admin routes
 * (Overview / User Management / Tuition Approval / Transactions).
 */
export function AdminProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<AdminUser[]>(adminUsers);
  const [tuitions, setTuitions] = useState<AdminTuition[]>(adminTuitions);
  const [payments, setPayments] = useState<DbPayment[]>([]);
  const [paymentsLoaded, setPaymentsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const [dbUsers, dbTuitions, dbPayments] = await Promise.all([
        fetchAllUsers(),
        fetchTutions(),
        fetchPayments(),
      ]);
      if (!active) return;

      setUsers(dbUsers.map(mapDbToAdminUser));
      setTuitions(dbTuitions.map(mapDbToAdminTuition));
      setPayments(dbPayments);
      setPaymentsLoaded(true);
    };

    void load();

    // Re-fetch whenever the admin comes back to this tab so freshly submitted
    // tutor posts appear immediately without a manual page reload.
    const onVisible = () => {
      if (document.visibilityState === "visible") void load();
    };
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      active = false;
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  const stats = useMemo<PlatformStats>(
    () =>
      users.length === 0 && tuitions.length === 0
        ? emptyPlatformStats
        : computeStats(users, tuitions, payments),
    [users, tuitions, payments]
  );

  const mappedPayments = useMemo<StripeTransaction[]>(
    () => payments.map(mapDbToTransaction),
    [payments]
  );

  const subscriptions = useMemo<StripeSubscription[]>(
    () => computeSubscriptions(payments),
    [payments]
  );

  const setRole = useCallback(
    (id: string, role: UserRole) => {
      const user = users.find((item) => item.id === id);
      if (!user || user.role === role) return;

      setUsers((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, role } : item
        )
      );

      void (async () => {
        try {
          const { data: session } = await authClient.getSession();
          if (!session?.user) return;
          await authClient.admin.setRole({ userId: id, role });
        } catch {
          // Ignore if Better Auth Admin call fails
        }
      })();
    },
    [users]
  );

  const setTuitionStatus = useCallback(
    (id: string, status: TuitionApprovalStatus) => {
      const tuition = tuitions.find((item) => item.id === id);
      if (!tuition || tuition.approvalStatus === status) return;

      setTuitions((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, approvalStatus: status } : item
        )
      );

      if (/^[a-f0-9]{24}$/i.test(id)) {
        void updateTutionApprovalStatus(id, status);
      }
    },
    [tuitions]
  );

  const value = useMemo<AdminStoreValue>(
    () => ({
      users,
      tuitions,
      payments: mappedPayments,
      paymentsLoaded,
      subscriptions,
      stats,
      setRole,
      setTuitionStatus,
    }),
    [
      users,
      tuitions,
      mappedPayments,
      paymentsLoaded,
      subscriptions,
      stats,
      setRole,
      setTuitionStatus,
    ]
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
