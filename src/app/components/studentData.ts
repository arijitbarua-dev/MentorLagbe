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

export const studentProfile = {
  name: "Tahmid Rahman",
  initials: "TR",
  plan: "Free",
  planBadge: "FREE",
  classInfo: "Class: 12 • HSC Science '26",
  institution:
    "Notre Dame College, Dhaka • Target: BUET EEE | Medical Admission",
  email: "tahmid.rahman@student.mentorlagbe.com",
  location: "Dhaka, Bangladesh",
  phone: "+880 1711-556688",
};

export const studentApplications: StudentApplication[] = [
  {
    id: "app-1",
    title: "HSC Higher Math & Physics Batch",
    mentor: {
      name: "Saifur Rahman",
      email: "saifur.rahman@mentorlagbe.com",
      initials: "SR",
    },
    level: "Class 11",
    subject: "Double Subject",
    fee: 3500,
    appliedDate: "12 May 2026",
    appliedTime: "10:45 PM",
    status: "accepted",
  },
  {
    id: "app-2",
    title: "Chemistry 2nd Paper Masterclass",
    mentor: {
      name: "Wasifuz Zaman",
      email: "wasifuz.zaman@mentorlagbe.com",
      initials: "WZ",
    },
    level: "Class 12",
    subject: "Chemistry",
    fee: 2800,
    appliedDate: "10 May 2026",
    appliedTime: "08:20 PM",
    status: "pending",
  },
  {
    id: "app-3",
    title: "Biology Special Care for Medical Prep",
    mentor: {
      name: "Tanvir Ayman",
      email: "tanvir.ayman@mentorlagbe.com",
      initials: "TA",
    },
    level: "Medical Prep",
    subject: "Biology",
    fee: 4000,
    appliedDate: "07 May 2026",
    appliedTime: "01:13 AM",
    status: "accepted",
  },
  {
    id: "app-4",
    title: "ICT Crash Course: C-Programming & HTML",
    mentor: {
      name: "Hasan Rafiq",
      email: "hasan.rafiq@mentorlagbe.com",
      initials: "HR",
    },
    level: "Class 10",
    subject: "ICT",
    fee: 2000,
    appliedDate: "02 May 2026",
    appliedTime: "06:42 PM",
    status: "rejected",
  },
  {
    id: "app-5",
    title: "English Spoken & IELTS Foundation",
    mentor: {
      name: "Nusrat Jahan",
      email: "nusrat.jahan@mentorlagbe.com",
      initials: "NJ",
    },
    level: "IELTS",
    subject: "Spoken English",
    fee: 3200,
    appliedDate: "28 Apr 2026",
    appliedTime: "09:15 PM",
    status: "pending",
  },
  {
    id: "app-6",
    title: "O/A Level Pure Mathematics Complete",
    mentor: {
      name: "Anwar Hossain",
      email: "anwar.hossain@mentorlagbe.com",
      initials: "AH",
    },
    level: "Cambridge / A-Level",
    subject: "Mathematics",
    fee: 4500,
    appliedDate: "25 Apr 2026",
    appliedTime: "04:30 PM",
    status: "rejected",
  },
  {
    id: "app-7",
    title: "Engineering Admission Physics Advance",
    mentor: {
      name: "Mahir Islam",
      email: "mahir.islam@mentorlagbe.com",
      initials: "MI",
    },
    level: "Admission Test",
    subject: "Physics",
    fee: 3800,
    appliedDate: "20 Apr 2026",
    appliedTime: "11:05 AM",
    status: "accepted",
  },
];