export type UserRole = "student" | "tutor" | "admin";
export type TuitionApprovalStatus = "pending" | "approved" | "rejected";
export type TransactionStatus = "pending" | "succeeded" | "refunded" | "failed";

/** Platform-wide statistics shown on the admin Overview (live via AdminStore). */
export type PlatformStats = {
  totalUsers: number;
  students: number;
  tutors: number;
  admins: number;
  verifiedTutors: number;
  pendingTuitions: number;
  approvedTuitions: number;
  rejectedTuitions: number;
  totalTuitions: number;
  /** Stripe revenue collected so far, in BDT. */
  stripeRevenue: number;
  activeSubscriptions: number;
};

export const emptyPlatformStats: PlatformStats = {
  totalUsers: 0,
  students: 0,
  tutors: 0,
  admins: 0,
  verifiedTutors: 0,
  pendingTuitions: 0,
  approvedTuitions: 0,
  rejectedTuitions: 0,
  totalTuitions: 0,
  stripeRevenue: 0,
  activeSubscriptions: 0,
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  status: "active" | "suspended";
  plan: "Free" | "Pro";
  joinedAt: string;
  initials: string;
  location: string;
};

export type AdminTuition = {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: "in-person" | "online" | "hybrid";
  location: string;
  fee: number;
  daysPerWeek: number;
  tutorName: string;
  tutorEmail: string;
  submittedAgo: string;
  submittedOn: string;
  sortKey: number;
  approvalStatus: TuitionApprovalStatus;
  violationNote?: string;
};

export type StripeTransaction = {
  id: string;
  userName: string;
  email: string;
  role: UserRole;
  planName: string;
  amount: number;
  transactionId: string;
  paymentDate: string;
  dateISO: string;
  status: TransactionStatus;
};

export type StripeSubscription = {
  id: string;
  userName: string;
  email: string;
  planName: string;
  amount: number;
  interval: "month" | "year";
  status: "active" | "past_due" | "canceled";
  /** Date the Pro plan was purchased (from the backend payments collection). */
  activatedOn: string;
};

export const adminUsers: AdminUser[] = [];
export const adminTuitions: AdminTuition[] = [];
export const stripeTransactions: StripeTransaction[] = [];
export const stripeSubscriptions: StripeSubscription[] = [];

export const roleOptions: { value: UserRole; label: string }[] = [
  { value: "student", label: "Student" },
  { value: "tutor", label: "Tutor" },
  { value: "admin", label: "Admin" },
];
