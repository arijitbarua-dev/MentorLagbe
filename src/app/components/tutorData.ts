export type TutorPlan = "free" | "pro";
export type ApprovalStatus = "pending" | "approved" | "rejected";
export type TuitionMode = "in-person" | "online" | "hybrid";
export type ApplicantStatus = "pending" | "accepted" | "rejected";

/** Free-plan tutors may create up to 2 tuition posts. Pro is unlimited. */
export const FREE_PLAN_POST_LIMIT = 2;

export type TuitionPost = {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: TuitionMode;
  location: string;
  timing: string;
  daysPerWeek: number;
  fee: number;
  feeType: "fixed" | "negotiable";
  description: string;
  bannerUrl?: string;
  /** Admin moderation status — new posts are saved as 'pending'. */
  approvalStatus: ApprovalStatus;
  /** Tutor-controlled Active / Closed toggle. */
  active: boolean;
  createdAt: string;
};

export type TutorApplicant = {
  id: string;
  tuitionId: string;
  tuitionTitle?: string;
  name: string;
  email: string;
  image?: string;
  phone: string;
  college: string;
  appliedAt: string;
  schedule: string;
  note: string;
  prevResult: string;
  prevResultSub: string;
  contact: string;
  residence: string;
  residenceSub: string;
  status: ApplicantStatus;
};

export const tutorTuitions: TuitionPost[] = [];
export const tutorApplicants: TutorApplicant[] = [];

export const subjectOptions = [
  "Higher Mathematics",
  "Pure Mathematics",
  "General Physics",
  "Chemistry",
  "Biology",
  "English Language",
  "ICT",
  "Bangla",
  "Accounting",
  "Mathematics",
];

export const classLevelOptions = [
  "Class 9-10 (SSC)",
  "Class 11-12 (HSC)",
  "O-Level",
  "A-Level",
  "Cambridge A-Level",
  "IELTS / Foundation",
  "Admission Test",
  "University Admission",
];

export const timingOptions = [
  "07:00 AM - 09:00 AM (Morning)",
  "10:00 AM - 12:00 PM (Day)",
  "04:00 PM - 06:00 PM (Afternoon)",
  "05:00 PM - 07:00 PM (Evening)",
  "05:30 PM - 07:30 PM (Evening)",
  "08:00 PM - 10:00 PM (Night)",
  "Flexible / Discuss with student",
];

export const daysOptions = [2, 3, 4, 5, 6];

export const modeOptions: {
  value: TuitionMode;
  label: string;
  hint: string;
}[] = [
  { value: "in-person", label: "In-Person / Home", hint: "Tutor at student location" },
  { value: "online", label: "Online Live", hint: "Zoom / Google Meet" },
  { value: "hybrid", label: "Hybrid Mode", hint: "Both physical & web" },
];
