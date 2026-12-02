export type UserRole = "student" | "tutor" | "admin";
export type TuitionApprovalStatus = "pending" | "approved" | "rejected";
export type TransactionStatus = "succeeded" | "refunded" | "failed";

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
  /** Stripe annual recurring revenue (ARR) in USD. */
  stripeRevenue: number;
  activeSubscriptions: number;
};

export const platformStats: PlatformStats = {
  totalUsers: 14820,
  students: 11360,
  tutors: 3442,
  admins: 18,
  verifiedTutors: 3410,
  pendingTuitions: 28,
  approvedTuitions: 1420,
  rejectedTuitions: 94,
  totalTuitions: 1542,
  stripeRevenue: 14820,
  activeSubscriptions: 1268,
};

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: "active" | "suspended";
  plan: "Free" | "Pro";
  joinedAt: string;
  initials: string;
  location: string;
};

/** Registered users shown in User Management (role managed via BetterAuth Admin). */
export const adminUsers: AdminUser[] = [
  {
    id: "u-1",
    name: "Sadia Islam",
    email: "sadia.islam2026@gmail.com",
    role: "student",
    status: "active",
    plan: "Pro",
    joinedAt: "12 Feb 2026",
    initials: "SI",
    location: "Dhanmondi, Dhaka",
  },
  {
    id: "u-2",
    name: "Nafis Rahman",
    email: "nafis.rahman@mentorlagbe.com",
    role: "tutor",
    status: "active",
    plan: "Pro",
    joinedAt: "04 Feb 2026",
    initials: "NR",
    location: "Dhanmondi, Dhaka",
  },
  {
    id: "u-3",
    name: "Tanvir Hasan",
    email: "tanvir.hasan.cse@gmail.com",
    role: "student",
    status: "active",
    plan: "Free",
    joinedAt: "20 Feb 2026",
    initials: "TH",
    location: "Residential Area, Dhaka",
  },
  {
    id: "u-4",
    name: "Farhana Akter",
    email: "farhana.akter.ssc@gmail.com",
    role: "student",
    status: "suspended",
    plan: "Free",
    joinedAt: "26 Jan 2026",
    initials: "FA",
    location: "Mirpur 10, Dhaka",
  },
  {
    id: "u-5",
    name: "Rafiul Karim",
    email: "rafiul.karim.bd@gmail.com",
    role: "tutor",
    status: "active",
    plan: "Free",
    joinedAt: "30 Jan 2026",
    initials: "RK",
    location: "Motijheel, Dhaka",
  },
  {
    id: "u-6",
    name: "Imran Hossain",
    email: "imran.hossain.al@gmail.com",
    role: "student",
    status: "active",
    plan: "Pro",
    joinedAt: "02 Mar 2026",
    initials: "IH",
    location: "Gulshan 2, Dhaka",
  },
  {
    id: "u-7",
    name: "Dr. Sanjida Akter",
    email: "sanjida.admin@mentorlagbe.com",
    role: "admin",
    status: "active",
    plan: "Free",
    joinedAt: "15 Dec 2025",
    initials: "SA",
    location: "Banani, Dhaka",
  },
];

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
  /** Epoch ms — used for Newest / Oldest sorting. */
  sortKey: number;
  approvalStatus: TuitionApprovalStatus;
  /** Policy note shown on rejected listings. */
  violationNote?: string;
};

/** Tuition posts submitted by tutors, awaiting / receiving admin moderation. */
export const adminTuitions: AdminTuition[] = [
  {
    id: "at-1",
    title: "HSC Chemistry Full Syllabus Crash Batch 2026",
    subject: "Chemistry",
    classLevel: "Class 11-12 (HSC)",
    mode: "in-person",
    location: "Mohammadpur, Dhaka",
    fee: 4200,
    daysPerWeek: 4,
    tutorName: "Mehedi Hasan",
    tutorEmail: "mehedi.hasan.tutor@gmail.com",
    submittedAgo: "Submitted 2 hours ago",
    submittedOn: "03 Dec 2026",
    sortKey: Date.UTC(2026, 11, 3, 10),
    approvalStatus: "pending",
  },
  {
    id: "at-2",
    title: "IELTS Speaking & Writing Intensive (Weekend)",
    subject: "English Language",
    classLevel: "IELTS / Foundation",
    mode: "online",
    location: "Online (Zoom)",
    fee: 3500,
    daysPerWeek: 2,
    tutorName: "Tasnia Farin",
    tutorEmail: "tasnia.farin.te@gmail.com",
    submittedAgo: "Submitted 5 hours ago",
    submittedOn: "03 Dec 2026",
    sortKey: Date.UTC(2026, 11, 3, 7),
    approvalStatus: "pending",
  },
  {
    id: "at-3",
    title: "Primary School Math & Science Home Tutor",
    subject: "Mathematics",
    classLevel: "Class 1-5",
    mode: "in-person",
    location: "Uttara Sector 7, Dhaka",
    fee: 2500,
    daysPerWeek: 5,
    tutorName: "Abdul Karim",
    tutorEmail: "abdul.karim.bd@gmail.com",
    submittedAgo: "Submitted yesterday",
    submittedOn: "02 Dec 2026",
    sortKey: Date.UTC(2026, 11, 2, 9),
    approvalStatus: "pending",
  },
  {
    id: "at-4",
    title: "SSC ICT Full Revision + Weekly Model Test",
    subject: "ICT",
    classLevel: "Class 9-10 (SSC)",
    mode: "hybrid",
    location: "Mirpur 10, Dhaka",
    fee: 3800,
    daysPerWeek: 3,
    tutorName: "Nafis Rahman",
    tutorEmail: "nafis.rahman@mentorlagbe.com",
    submittedAgo: "Approved 3 days ago",
    submittedOn: "30 Nov 2026",
    sortKey: Date.UTC(2026, 10, 30, 12),
    approvalStatus: "approved",
  },
  {
    id: "at-5",
    title: "A-Level Pure Mathematics & Mechanics Course",
    subject: "Pure Mathematics",
    classLevel: "A-Level",
    mode: "online",
    location: "Online (Google Meet)",
    fee: 5500,
    daysPerWeek: 2,
    tutorName: "Rafiul Karim",
    tutorEmail: "rafiul.karim.bd@gmail.com",
    submittedAgo: "Approved 6 days ago",
    submittedOn: "27 Nov 2026",
    sortKey: Date.UTC(2026, 10, 27, 12),
    approvalStatus: "approved",
  },
  {
    id: "at-6",
    title: "Full HSC Physics Note PDF Selling",
    subject: "General Physics",
    classLevel: "Class 11-12 (HSC)",
    mode: "online",
    location: "Online (Delivery)",
    fee: 500,
    daysPerWeek: 7,
    tutorName: "Shuvo Das",
    tutorEmail: "shuvo.deals@gmail.com",
    submittedAgo: "Rejected 2 days ago",
    submittedOn: "01 Dec 2026",
    sortKey: Date.UTC(2026, 11, 1, 12),
    approvalStatus: "rejected",
    violationNote:
      "Listing promotes third-party digital note reselling — violates platform content policy (no unauthorized material sales).",
  },
];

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

/** Stripe payment records (payments collection) shown in Transaction Management. */
export const stripeTransactions: StripeTransaction[] = [
  {
    id: "p-1",
    userName: "Sadia Islam",
    email: "sadia.islam2026@gmail.com",
    role: "student",
    planName: "Pro Monthly",
    amount: 9.99,
    transactionId: "ch_3NxP2k8Jm1",
    paymentDate: "02 Dec 2026",
    dateISO: "2026-12-02",
    status: "succeeded",
  },
  {
    id: "p-2",
    userName: "Nafis Rahman",
    email: "nafis.rahman@mentorlagbe.com",
    role: "tutor",
    planName: "Pro Annual",
    amount: 99.99,
    transactionId: "ch_3NxK9a4Rt2",
    paymentDate: "01 Dec 2026",
    dateISO: "2026-12-01",
    status: "succeeded",
  },
  {
    id: "p-3",
    userName: "Farhana Akter",
    email: "farhana.akter.ssc@gmail.com",
    role: "student",
    planName: "Pro Monthly",
    amount: 9.99,
    transactionId: "ch_3NxJ7c2Wq9",
    paymentDate: "29 Nov 2026",
    dateISO: "2026-11-29",
    status: "succeeded",
  },
  {
    id: "p-4",
    userName: "Rafiul Karim",
    email: "rafiul.karim.bd@gmail.com",
    role: "tutor",
    planName: "Pro Monthly",
    amount: 19.99,
    transactionId: "ch_3NxH5d6Yp4",
    paymentDate: "28 Nov 2026",
    dateISO: "2026-11-28",
    status: "refunded",
  },
  {
    id: "p-5",
    userName: "Tanvir Hasan",
    email: "tanvir.hasan.cse@gmail.com",
    role: "student",
    planName: "Pro Monthly",
    amount: 9.99,
    transactionId: "ch_3NxF3e8Zx7",
    paymentDate: "27 Nov 2026",
    dateISO: "2026-11-27",
    status: "succeeded",
  },
  {
    id: "p-6",
    userName: "Imran Hossain",
    email: "imran.hossain.al@gmail.com",
    role: "student",
    planName: "Pro Annual",
    amount: 99.99,
    transactionId: "ch_3NxD1f5Bn3",
    paymentDate: "25 Nov 2026",
    dateISO: "2026-11-25",
    status: "succeeded",
  },
  {
    id: "p-7",
    userName: "Nusrat Jahan",
    email: "nusrat.jahan.nsd@gmail.com",
    role: "student",
    planName: "Pro Monthly",
    amount: 9.99,
    transactionId: "ch_3NxB8g2Mc6",
    paymentDate: "24 Nov 2026",
    dateISO: "2026-11-24",
    status: "failed",
  },
  {
    id: "p-8",
    userName: "Mehedi Hasan",
    email: "mehedi.hasan.ss@gmail.com",
    role: "tutor",
    planName: "Pro Monthly",
    amount: 19.99,
    transactionId: "ch_3Nx96h4Ld8",
    paymentDate: "22 Nov 2026",
    dateISO: "2026-11-22",
    status: "succeeded",
  },
  {
    id: "p-9",
    userName: "Ayesha Siddiqua",
    email: "ayesha.siddiqua.ol@gmail.com",
    role: "student",
    planName: "Pro Monthly",
    amount: 9.99,
    transactionId: "ch_3Nx74j9Kf1",
    paymentDate: "20 Nov 2026",
    dateISO: "2026-11-20",
    status: "succeeded",
  },
  {
    id: "p-10",
    userName: "Dr. Sanjida Akter",
    email: "sanjida.admin@mentorlagbe.com",
    role: "admin",
    planName: "Pro Annual",
    amount: 99.99,
    transactionId: "ch_3Nx52k7Hg5",
    paymentDate: "18 Nov 2026",
    dateISO: "2026-11-18",
    status: "succeeded",
  },
  {
    id: "p-11",
    userName: "Zubair Ahmed",
    email: "zubair.ahmed.ssc@gmail.com",
    role: "student",
    planName: "Pro Monthly",
    amount: 9.99,
    transactionId: "ch_3Nx31m6Jv2",
    paymentDate: "15 Nov 2026",
    dateISO: "2026-11-15",
    status: "refunded",
  },
  {
    id: "p-12",
    userName: "Maisha Rahman",
    email: "maisha.rahman.ssc@gmail.com",
    role: "student",
    planName: "Pro Monthly",
    amount: 9.99,
    transactionId: "ch_3Nx10n3Tq9",
    paymentDate: "12 Nov 2026",
    dateISO: "2026-11-12",
    status: "succeeded",
  },
];

export type StripeSubscription = {
  id: string;
  userName: string;
  email: string;
  planName: string;
  amount: number;
  interval: "month" | "year";
  status: "active" | "past_due" | "canceled";
  renewsAt: string;
};

/** Recent Stripe subscriptions panel on the admin Overview. */
export const stripeSubscriptions: StripeSubscription[] = [
  {
    id: "sub-1",
    userName: "Nafis Rahman",
    email: "nafis.rahman@mentorlagbe.com",
    planName: "Pro Annual",
    amount: 99.99,
    interval: "year",
    status: "active",
    renewsAt: "01 Dec 2027",
  },
  {
    id: "sub-2",
    userName: "Sadia Islam",
    email: "sadia.islam2026@gmail.com",
    planName: "Pro Monthly",
    amount: 9.99,
    interval: "month",
    status: "active",
    renewsAt: "02 Jan 2027",
  },
  {
    id: "sub-3",
    userName: "Rafiul Karim",
    email: "rafiul.karim.bd@gmail.com",
    planName: "Pro Monthly",
    amount: 19.99,
    interval: "month",
    status: "past_due",
    renewsAt: "28 Dec 2026",
  },
  {
    id: "sub-4",
    userName: "Farhana Akter",
    email: "farhana.akter.ssc@gmail.com",
    planName: "Pro Monthly",
    amount: 9.99,
    interval: "month",
    status: "canceled",
    renewsAt: "Ends 29 Dec 2026",
  },
];

export const adminProfile = {
  name: "Tahmid Rahman",
  initials: "TR",
  email: "tahmid.admin@mentorlagbe.com",
};

export const roleOptions: { value: UserRole; label: string }[] = [
  { value: "student", label: "Student" },
  { value: "tutor", label: "Tutor" },
  { value: "admin", label: "Admin" },
];
