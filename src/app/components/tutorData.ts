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
  name: string;
  email: string;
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

export const tutorProfile = {
  name: "Nafis Rahman",
  initials: "NR",
  plan: "pro" as TutorPlan,
  planBadge: "PRO",
  credentials: "HSC '26",
  bestBadge: "BEST O/A '23",
  tagline: "Advanced STEM: O/A Levels & HSC Higher Mathematics",
  location: "Dhanmondi, Dhaka",
  rating: "4.96",
  reviews: "38 Reviews",
  email: "nafis.rahman@mentorlagbe.com",
  phone: "+880 1712-334455",
};

export const tutorTuitions: TuitionPost[] = [
  {
    id: "t-1",
    title: "HSC Higher Math & Physics Intensive Care Batch 2026",
    subject: "Higher Mathematics",
    classLevel: "Class 11-12 (HSC)",
    mode: "in-person",
    location: "Dhanmondi, Dhaka",
    timing: "05:00 PM - 07:00 PM (Evening)",
    daysPerWeek: 3,
    fee: 5000,
    feeType: "fixed",
    description:
      "Comprehensive coverage of NCTB Higher Math & Physics syllabus with focus on BUET standard conceptual clarity. Weekly chapter tests, lecture notes and curated question banks.",
    approvalStatus: "approved",
    active: true,
    createdAt: "10 May 2026",
  },
  {
    id: "t-2",
    title: "O/A Level Pure Mathematics & Mechanics Complete Course",
    subject: "Pure Mathematics",
    classLevel: "Cambridge A-Level",
    mode: "online",
    location: "",
    timing: "06:30 PM - 08:30 PM (Evening)",
    daysPerWeek: 2,
    fee: 4500,
    feeType: "negotiable",
    description:
      "Complete Edexcel/ Cambridge Pure Mathematics & Mechanics course with past-paper intensive practice and weekly online doubt-clearing sessions.",
    approvalStatus: "pending",
    active: true,
    createdAt: "08 May 2026",
  },
  {
    id: "t-3",
    title: "SSC Physics Foundation & Numerical Problem Solving",
    subject: "General Physics",
    classLevel: "Class 9-10 (SSC)",
    mode: "hybrid",
    location: "Mirpur 10, Dhaka",
    timing: "04:00 PM - 06:00 PM (Afternoon)",
    daysPerWeek: 3,
    fee: 3800,
    feeType: "fixed",
    description:
      "Board-pattern Physics foundation batch covering numerical problem solving, chapter-wise model tests and SSC board question bank discussions.",
    approvalStatus: "approved",
    active: true,
    createdAt: "05 May 2026",
  },
  {
    id: "t-4",
    title: "English Speaking & Grammatical Foundation for IELTS",
    subject: "English Language",
    classLevel: "IELTS / Foundation",
    mode: "online",
    location: "",
    timing: "08:00 PM - 09:30 PM (Night)",
    daysPerWeek: 2,
    fee: 2500,
    feeType: "fixed",
    description:
      "Speaking-focused English foundation with grammar drills, IELTS module introduction and weekly one-to-one speaking evaluation.",
    approvalStatus: "approved",
    active: false,
    createdAt: "01 May 2026",
  },
];

export const tutorApplicants: TutorApplicant[] = [
  // HSC Higher Math & Physics (t-1): 3 pending, 1 accepted, 1 rejected
  {
    id: "a-1",
    tuitionId: "t-1",
    name: "Sadia Islam",
    email: "sadia.islam2026@gmail.com",
    phone: "+880 1712-998877",
    college: "Notre Dame College | Class 12",
    appliedAt: "Applied 2 hours ago",
    schedule: "3 Days/week (Sun, Tue, Thu) • 05:00 PM - 08:00 PM",
    note: "Looking for special guidance on HSC syllabus and revision. Need mock test feedback before pre-boards in September. Classroom or home online fine.",
    prevResult: "SSC GPA 5.00 (Golden)",
    prevResultSub: "Golden Scholarship, Group: Science",
    contact: "Dr. Islam (Father) +880 1711-223344",
    residence: "Dhanmondi 27/A, Dhaka",
    residenceSub: "Near Dhanmondi 27 Camellia Gate",
    status: "pending",
  },
  {
    id: "a-2",
    tuitionId: "t-1",
    name: "Tanvir Hasan",
    email: "tanvir.hasan.cse@gmail.com",
    phone: "+880 1811-556677",
    college: "Residential Model College | Class 11",
    appliedAt: "Applied yesterday",
    schedule: "Weekdays Only & Full • Morning 07:00 AM - 11:30 AM",
    note: "Targeting BUET CSE on EEE. Have solved JU Uddhokkito Sir's book once, need deep problem-solving in Coordinate Geometry & Definite Integrals.",
    prevResult: "HSC Candidate 2026",
    prevResultSub: "Merit Dropout (O-Level Runner-up)",
    contact: "Mrs. S. Hasan (Mother) +880 1911-887766",
    residence: "BUET Engineering Batch",
    residenceSub: "Willing to relocate immediately",
    status: "pending",
  },
  {
    id: "a-3",
    tuitionId: "t-1",
    name: "Nusrat Jahan",
    email: "nusrat.jahan.nsd@gmail.com",
    phone: "+880 1533-112244",
    college: "Viqarunnisa Noon School | A-Level",
    appliedAt: "Applied 3 days ago",
    schedule: "2 Days/week (Mon, Thu) • 05:30 PM - 07:30 PM (Online via Google Meet)",
    note: "Weak in integration problems and practical geometry. Aiming for A* in the upcoming CIE/Edexcel Paper series.",
    prevResult: "O-Level A1 GPA",
    prevResultSub: "8 A1s, Group: Science",
    contact: "Mr. A. Jahan (Father) +880 1611-334455",
    residence: "Banani 11, Dhaka",
    residenceSub: "Prefers online or Banani-based home tuition",
    status: "accepted",
  },
  {
    id: "a-4",
    tuitionId: "t-1",
    name: "Mehedi Hasan",
    email: "mehedi.hasan.ss@gmail.com",
    phone: "+880 1777-445566",
    college: "Adamjee Cantonment College | Class 12",
    appliedAt: "Applied 4 days ago",
    schedule: "2 Days/week (Wed, Fri) • 03:00 PM - 05:00 PM",
    note: "Finding aromatic conversions and SN1/SN2 reactions in chemistry difficult to retain. Need structured assignments and weekly quizzes.",
    prevResult: "SSC GPA 5.00",
    prevResultSub: "Group: Science, Rangpur Board",
    contact: "Md. Hasan (Father) +880 1811-229933",
    residence: "Cantonment, Dhaka",
    residenceSub: "Home tuition only within cantonment area",
    status: "pending",
  },
  {
    id: "a-5",
    tuitionId: "t-1",
    name: "Rafiul Karim",
    email: "rafiul.karim.bd@gmail.com",
    phone: "+880 1955-667788",
    college: "Ideal School & College | Class 11",
    appliedAt: "Applied 5 days ago",
    schedule: "4 Days/week (Sun, Mon, Wed, Thu) • 06:00 PM - 08:00 PM",
    note: "Need crash-course style preparation before admission tests. Available for extra sessions during exams.",
    prevResult: "SSC GPA 4.89",
    prevResultSub: "Group: Science, Dhaka Board",
    contact: "Morjina Karim (Mother) +880 1711-554433",
    residence: "Motijheel, Dhaka",
    residenceSub: "Can travel to Dhanmondi",
    status: "rejected",
  },

  // O/A Level Pure Mathematics (t-2): 2 pending
  {
    id: "a-6",
    tuitionId: "t-2",
    name: "Ayesha Siddiqua",
    email: "ayesha.siddiqua.ol@gmail.com",
    phone: "+880 1633-998877",
    college: "Oxford International School | O-Level",
    appliedAt: "Applied 6 hours ago",
    schedule: "2 Days/week (Sat, Tue) • 07:00 PM - 09:00 PM (Online)",
    note: "Struggling with mechanics vectors and pure math proofs. Need a patient tutor who can explain step by step.",
    prevResult: "O-Level 6 A1s, 2 A2s",
    prevResultSub: "Group: Science",
    contact: "Mr. Siddiqua (Father) +880 1722-110099",
    residence: "Uttara Sector 7, Dhaka",
    residenceSub: "Online classes preferred",
    status: "pending",
  },
  {
    id: "a-7",
    tuitionId: "t-2",
    name: "Imran Hossain",
    email: "imran.hossain.al@gmail.com",
    phone: "+880 1844-223311",
    college: "Scholars' Home | A-Level",
    appliedAt: "Applied 2 days ago",
    schedule: "3 Days/week (Sun, Tue, Thu) • 08:00 PM - 10:00 PM",
    note: "Preparing for Cambridge A-Level May session. Need full syllabus coverage of Pure Mathematics 1 & 2 plus weekly timed practice.",
    prevResult: "A-Level AS: 3 Bs",
    prevResultSub: "Predicted ABB",
    contact: "Mrs. Hossain (Mother) +880 1911-776655",
    residence: "Gulshan 2, Dhaka",
    residenceSub: "Online or home tuition acceptable",
    status: "pending",
  },

  // SSC Physics Foundation (t-3): 2 pending, 1 accepted, 1 rejected
  {
    id: "a-8",
    tuitionId: "t-3",
    name: "Farhana Akter",
    email: "farhana.akter.ssc@gmail.com",
    phone: "+880 1766-334422",
    college: "Government Girls' High School | Class 10",
    appliedAt: "Applied 1 day ago",
    schedule: "3 Days/week (Sun, Wed, Fri) • 04:00 PM - 06:00 PM",
    note: "Physics numericals scare me, especially light and electricity chapters. Want regular practice sheets before board exams.",
    prevResult: "SSC Pre-test GPA 4.72",
    prevResultSub: "Group: Science",
    contact: "Abdul Karim (Father) +880 1711-665544",
    residence: "Mirpur 10, Dhaka",
    residenceSub: "Walking distance from tuition centre",
    status: "accepted",
  },
  {
    id: "a-9",
    tuitionId: "t-3",
    name: "Zubair Ahmed",
    email: "zubair.ahmed.ssc@gmail.com",
    phone: "+880 1855-778899",
    college: "Notre Dame School | Class 9",
    appliedAt: "Applied 3 days ago",
    schedule: "2 Days/week (Mon, Thu) • 03:30 PM - 05:30 PM",
    note: "Need concept-based learning rather than rote memorization. My goal is GPA 5 in SSC science group.",
    prevResult: "Class 8 GPA 4.91",
    prevResultSub: "Group: Science",
    contact: "Salma Ahmed (Mother) +880 1911-443322",
    residence: "Pallabi, Dhaka",
    residenceSub: "Hybrid mode preferred",
    status: "pending",
  },
  {
    id: "a-10",
    tuitionId: "t-3",
    name: "Maisha Rahman",
    email: "maisha.rahman.ssc@gmail.com",
    phone: "+880 1677-112233",
    college: "BAF Shaheen College | Class 10",
    appliedAt: "Applied 4 days ago",
    schedule: "4 Days/week (Sun, Mon, Wed, Thu) • 05:00 PM - 07:00 PM",
    note: "Board exam this year — need intensive revision, model test discussions and quick doubt solving before tests.",
    prevResult: "SSC Pre-test GPA 4.94",
    prevResultSub: "Group: Science, Dhaka Board",
    contact: "Wg. Cdr. Rahman (Father) +880 1711-990011",
    residence: "BAF Base, Dhaka",
    residenceSub: "Home tuition at base area only",
    status: "pending",
  },
  {
    id: "a-11",
    tuitionId: "t-3",
    name: "Shakib Rahman",
    email: "shakib.rahman.ssc@gmail.com",
    phone: "+880 1799-556644",
    college: "Khilgaon Government High School | Class 9",
    appliedAt: "Applied 6 days ago",
    schedule: "1 Day/week (Friday) • 10:00 AM - 01:00 PM",
    note: "Only available on Fridays due to cricket practice. Looking for a compact weekly review session.",
    prevResult: "Class 9 Pre-test GPA 4.21",
    prevResultSub: "Group: Science",
    contact: "Anwar Rahman (Uncle) +880 1811-332211",
    residence: "Khilgaon, Dhaka",
    residenceSub: "Friday-only availability",
    status: "rejected",
  },

  // English / IELTS Foundation (t-4): 2 pending, 4 accepted, 1 rejected
  {
    id: "a-12",
    tuitionId: "t-4",
    name: "Tahmid Chowdhury",
    email: "tahmid.chowdhury.ielts@gmail.com",
    phone: "+880 1722-887766",
    college: "North South University | Foundation",
    appliedAt: "Applied 5 hours ago",
    schedule: "2 Days/week (Sat, Wed) • 08:00 PM - 09:30 PM (Online)",
    note: "Need speaking-band improvement from 5.5 to 7.0. Regular mock interviews and writing feedback would help most.",
    prevResult: "IELTS Overall 5.5",
    prevResultSub: "Speaking 5.0, Writing 5.5",
    contact: "Rehana Chowdhury (Mother) +880 1911-667788",
    residence: "Bashundhara R/A, Dhaka",
    residenceSub: "Online classes only",
    status: "pending",
  },
  {
    id: "a-13",
    tuitionId: "t-4",
    name: "Nafisa Tariq",
    email: "nafisa.tariq.english@gmail.com",
    phone: "+880 1655-443322",
    college: "Brac University | Undergrad Prep",
    appliedAt: "Applied 2 days ago",
    schedule: "3 Days/week (Sun, Tue, Thu) • 08:30 PM - 09:30 PM",
    note: "Grammar basics are weak and I freeze while speaking. Want a friendly tutor for daily conversation practice.",
    prevResult: "HSC English 78",
    prevResultSub: "Group: Business Studies",
    contact: "Tariq Aziz (Father) +880 1711-224466",
    residence: "Mohakhali, Dhaka",
    residenceSub: "Online or home tuition",
    status: "accepted",
  },
  {
    id: "a-14",
    tuitionId: "t-4",
    name: "Ariful Islam",
    email: "ariful.islam.ielts@gmail.com",
    phone: "+880 1866-990011",
    college: "United International University | CSE",
    appliedAt: "Applied 3 days ago",
    schedule: "2 Days/week (Fri, Sat) • 07:00 PM - 08:30 PM",
    note: "Preparing for IELTS to apply abroad next year. Need writing Task 2 structure drills and speaking mock tests.",
    prevResult: "IELTS Overall 6.0",
    prevResultSub: "Writing 5.5, Reading 6.5",
    contact: "Rahima Islam (Mother) +880 1911-554477",
    residence: "Jatrabari, Dhaka",
    residenceSub: "Online classes preferred",
    status: "accepted",
  },
  {
    id: "a-15",
    tuitionId: "t-4",
    name: "Sumaiya Khan",
    email: "sumaiya.khan.english@gmail.com",
    phone: "+880 1733-665544",
    college: "Independent University | MBA Prep",
    appliedAt: "Applied 5 days ago",
    schedule: "2 Days/week (Mon, Thu) • 09:00 PM - 10:00 PM",
    note: "Interview English and email writing are my focus areas. Prefer short evening sessions after work.",
    prevResult: "IELTS Overall 6.5",
    prevResultSub: "Speaking 6.0, Listening 7.0",
    contact: "Kamal Khan (Husband) +880 1811-776633",
    residence: "Dhanmondi 32, Dhaka",
    residenceSub: "Online sessions only",
    status: "accepted",
  },
  {
    id: "a-16",
    tuitionId: "t-4",
    name: "Zahid Hasan",
    email: "zahid.hasan.ielts@gmail.com",
    phone: "+880 1644-112255",
    college: "East West University | Foundation",
    appliedAt: "Applied 6 days ago",
    schedule: "3 Days/week (Sun, Tue, Fri) • 08:00 PM - 09:00 PM",
    note: "Reading speed is slow and vocabulary is limited. Looking for weekly word-lists and timed practice.",
    prevResult: "IELTS Overall 5.5",
    prevResultSub: "Reading 5.0, Writing 5.0",
    contact: "Hasan Mahmud (Father) +880 1711-889900",
    residence: "Badda, Dhaka",
    residenceSub: "Online classes preferred",
    status: "accepted",
  },
  {
    id: "a-17",
    tuitionId: "t-4",
    name: "Hridoy Ahmed",
    email: "hridoy.ahmed.english@gmail.com",
    phone: "+880 1788-334455",
    college: "Daffodil International University | Foundation",
    appliedAt: "Applied 1 week ago",
    schedule: "1 Day/week (Sunday) • 06:00 PM - 08:00 PM",
    note: "Want a weekly full-skill class covering speaking, writing and grammar before my foundation exam.",
    prevResult: "HSC English 55",
    prevResultSub: "Group: Science",
    contact: "Nasrin Ahmed (Mother) +880 1911-112233",
    residence: "Ashulia, Dhaka",
    residenceSub: "Sunday-only online class",
    status: "pending",
  },
  {
    id: "a-18",
    tuitionId: "t-4",
    name: "Rafiul Zaman",
    email: "rafiul.zaman.english@gmail.com",
    phone: "+880 1577-889911",
    college: "International Islamic University | Law",
    appliedAt: "Applied 1 week ago",
    schedule: "5 Days/week (Sun-Thu) • 07:00 AM - 08:00 AM",
    note: "Need early-morning intensive practice for a scholarship test next month. Very tight deadline.",
    prevResult: "HSC GPA 4.67",
    prevResultSub: "Group: Humanities",
    contact: "Zaman Sheikh (Father) +880 1811-445566",
    residence: "Demra, Dhaka",
    residenceSub: "Morning slots only",
    status: "rejected",
  },
];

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