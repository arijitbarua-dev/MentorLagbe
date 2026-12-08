import type { DbApplication } from "@/lib/actions/application";

export type ApplicationStatus = "pending" | "accepted" | "rejected";

export type StudentApplication = {
  id: string;
  title: string;
  mentor: {
    name: string;
    email: string;
    initials: string;
    image?: string;
  };
  level: string;
  subject: string;
  fee: number;
  appliedDate: string;
  appliedTime: string;
  status: ApplicationStatus;
};

export const studentApplications: StudentApplication[] = [];

export function mapDbToStudentApplication(
  doc: DbApplication
): StudentApplication {
  const dt = new Date(Date.parse(doc.appliedAt) || Date.now());
  const initials =
    doc.tutorName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "VT";

  return {
    id: doc.id,
    title: doc.tuitionTitle,
    mentor: {
      name: doc.tutorName || "Verified Tutor",
      email: doc.tutorEmail || "",
      initials,
      image: doc.tutorImage || "",
    },
    level: doc.classLevel || "—",
    subject: doc.subject || "—",
    fee: Number(doc.monthlyFee) || 0,
    appliedDate: dt.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    appliedTime: dt.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    }),
    status: doc.status,
  };
}
