export type ApplicationStatus = "pending" | "accepted" | "rejected";

export type StudentApplication = {
  id: string;
  title: string;
  mentor: {
    name: string;
    email: string;
    initials: string;
  };
  level: string;
  subject: string;
  fee: number;
  appliedDate: string;
  appliedTime: string;
  status: ApplicationStatus;
};

export const studentApplications: StudentApplication[] = [];
