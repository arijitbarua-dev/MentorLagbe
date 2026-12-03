export type DeliveryMode = "Hybrid" | "Online Live" | "In-Person";
export type FeeType = "Fixed Fee" | "Negotiable";

export interface TuitionBatch {
  id: string;
  batchCode: string;
  category: string;
  subject: string;
  classLevel: string;
  title: string;
  mode: DeliveryMode;
  modeDetail: string;
  location: string;
  schedule: string;
  syllabusSummary: string;
  syllabusTopics: string[];
  capacityLabel: string;
  capacityHighlight: string;
  isLowSeats?: boolean;
  filledSeats: number;
  totalSeats: number;
  fee: number;
  feeType: FeeType;
  ctaLabel: "View Syllabus" | "View Details" | "View Demo";
  image: string;
  startDate: string;
  classDuration: string;
  studyMaterials: string;
  tutor: {
    name: string;
    initials: string;
    qualification: string;
    rating: number;
    reviewsCount: number;
    studentsMentored: string;
    responseRate: string;
    bio: string;
  };
}

export const TUITION_BATCHES: TuitionBatch[] = [
  {
    id: "ml-buet-2026",
    batchCode: "ML-BUET-2026",
    category: "Engineering Admission",
    subject: "Higher Mathematics & Mechanics",
    classLevel: "Class 12 / Engineering Admission",
    title: "BUET & Engineering Admission Advanced Calculus & Mechanics 2026",
    mode: "Hybrid",
    modeDetail: "Hybrid (Dhanmondi 8/A + Zoom Live)",
    location: "Dhanmondi",
    schedule: "3 Days/week (Fri, Sat, Mon • 07:30 PM)",
    syllabusSummary:
      "Includes 24 curated lecture sheets, differential shortcut techniques & weekly model tests.",
    syllabusTopics: [
      "Differential & Integral Calculus with Admission Shortcuts",
      "Vector Mechanics, Statics & Rigid Body Dynamics",
      "Conics, Complex Numbers & Coordinate Geometry",
      "Weekly BUET-Pattern Written & MCQ Mock Evaluations",
    ],
    capacityLabel: "Batch capacity: 10/12 filled",
    capacityHighlight: "2 seats left",
    isLowSeats: true,
    filledSeats: 10,
    totalSeats: 12,
    fee: 6500,
    feeType: "Fixed Fee",
    ctaLabel: "View Syllabus",
    image: "/images/banner.png",
    startDate: "Next Sunday",
    classDuration: "90 mins",
    studyMaterials: "24 Lecture Sheets Included",
    tutor: {
      name: "Ahsan Habib",
      initials: "AH",
      qualification: "BUET CSE '24 • Pro Mentor",
      rating: 4.9,
      reviewsCount: 86,
      studentsMentored: "140+ Students",
      responseRate: "98%",
      bio: "With over 4 years of dedicated engineering admission coaching experience in Dhaka, Ahsan has guided dozens of students into BUET, CKRUET, and Dhaka University. His teaching philosophy emphasizes visual intuition in calculus and structured problem decomposition in mechanics.",
    },
  },
  {
    id: "ml-med-bio-2026",
    batchCode: "ML-MED-2026",
    category: "Medical Admission",
    subject: "Biology (Genetics & Physiology)",
    classLevel: "HSC / Medical Admission",
    title: "Medical Biology 2nd Paper (Genetics & Physiology) Complete Mastery",
    mode: "In-Person",
    modeDetail: "In-Person Home Tutoring (Lalmatia / Dhanmondi)",
    location: "Lalmatia",
    schedule: "2 Days/week (Flexible Afternoons)",
    syllabusSummary:
      "Deep conceptual coverage, colored medical diagrams, chapter-wise MCQ banks & daily quizzes.",
    syllabusTopics: [
      "Human Physiology: Digestion, Circulation & Respiration",
      "Genetics, Evolution & Molecular Biology Line-by-Line",
      "High-Yield Textbook Table & Diagram Mastery",
      "Daily 50-Mark Rapid Medical MCQ Assessments",
    ],
    capacityLabel: "Class format",
    capacityHighlight: "1-on-1 Personalized Care",
    filledSeats: 1,
    totalSeats: 1,
    fee: 5500,
    feeType: "Negotiable",
    ctaLabel: "View Details",
    image: "/images/banner.png",
    startDate: "Flexible Start",
    classDuration: "75 mins",
    studyMaterials: "Colored Diagram Notes Included",
    tutor: {
      name: "Dr. Nusrat Jahan Fariha",
      initials: "NF",
      qualification: "Dhaka Medical College • Verified",
      rating: 5.0,
      reviewsCount: 112,
      studentsMentored: "95+ Students",
      responseRate: "99%",
      bio: "A graduate of Dhaka Medical College with 5+ years of medical admission mentoring, Dr. Nusrat specializes in breaking down complex physiology and genetics chapters into memorable visual frameworks.",
    },
  },
  {
    id: "ml-hsc-math-phys-2026",
    batchCode: "ML-HSC-2026",
    category: "HSC Science",
    subject: "Higher Math & Physics",
    classLevel: "HSC (Class 11-12)",
    title: "HSC Higher Math & Physics Intensive Care Batch 2026",
    mode: "In-Person",
    modeDetail: "In-Person (Dhanmondi, Dhaka)",
    location: "Dhanmondi",
    schedule: "3 Days/week (Sun, Tue, Thu • 06:00 PM)",
    syllabusSummary:
      "Targeting board syllabus with Ketab Uddin & Shahjahan Tapan high-yield problem sets.",
    syllabusTopics: [
      "HSC Physics 1st & 2nd Paper Core Derivations & Numerics",
      "Higher Math Matrices, Trigonometry & Calculus",
      "Board Creative Question (CQ) Structuring Techniques",
      "Monthly Full-Length Board Standard Exams",
    ],
    capacityLabel: "Batch capacity: 7/12 filled",
    capacityHighlight: "5 seats remaining",
    filledSeats: 7,
    totalSeats: 12,
    fee: 5000,
    feeType: "Fixed Fee",
    ctaLabel: "View Details",
    image: "/images/banner.png",
    startDate: "1st of Next Month",
    classDuration: "90 mins",
    studyMaterials: "18 Formula & CQ Booklets",
    tutor: {
      name: "Nafis Rahman",
      initials: "NR",
      qualification: "BUET '21 • Top Rated Instructor",
      rating: 4.8,
      reviewsCount: 64,
      studentsMentored: "110+ Students",
      responseRate: "96%",
      bio: "Nafis has mentored HSC Science students across Bangla and English versions for over 4 years, focusing on crystal-clear fundamentals and fast exam problem-solving.",
    },
  },
  {
    id: "ml-ielts-2026",
    batchCode: "ML-IELTS-2026",
    category: "English / IELTS",
    subject: "IELTS & Spoken English",
    classLevel: "IELTS / All Levels",
    title: "IELTS Academic Band 8.0 & Spoken English Intensive Support",
    mode: "Online Live",
    modeDetail: "Online Live (Google Meet & Miro Board)",
    location: "Online",
    schedule: "2 Days/week (Evening Shift • 08:30 PM)",
    syllabusSummary:
      "Personalized speaking mock interviews, Cambridge test simulation & writing task feedback.",
    syllabusTopics: [
      "IELTS Writing Task 1 & Task 2 Band 8+ Structuring",
      "1-on-1 Live Speaking Mock Interviews with Feedback",
      "Reading Skimming, Scanning & True/False/NG Precision",
      "Cambridge Official Practice Test Walkthroughs",
    ],
    capacityLabel: "Batch capacity: 6/12 slots",
    capacityHighlight: "6 slots open",
    filledSeats: 6,
    totalSeats: 12,
    fee: 4500,
    feeType: "Fixed Fee",
    ctaLabel: "View Demo",
    image: "/images/banner.png",
    startDate: "Next Monday",
    classDuration: "75 mins",
    studyMaterials: "Cambridge Mock Pack Included",
    tutor: {
      name: "Tanvir Hasan",
      initials: "TH",
      qualification: "IBA, DU • Verified Tutor",
      rating: 4.9,
      reviewsCount: 95,
      studentsMentored: "180+ Students",
      responseRate: "97%",
      bio: "An IBA, Dhaka University graduate and IELTS 8.5 scorer, Tanvir helps university applicants and professionals achieve their target IELTS bands through structured feedback.",
    },
  },
  {
    id: "ml-cambridge-math-2026",
    batchCode: "ML-CAIE-2026",
    category: "O/A Level",
    subject: "Mathematics & Mechanics",
    classLevel: "O/A Level",
    title: "Cambridge O & A Level Pure Mathematics & Mechanics Complete Care",
    mode: "Online Live",
    modeDetail: "Online Live (Zoom Interactive)",
    location: "Online",
    schedule: "2 Days/week (Fri & Sat • Morning 10:00 AM)",
    syllabusSummary:
      "10-year past paper breakdown, P1-P4 step-by-step solving & mark-scheme insights.",
    syllabusTopics: [
      "CAIE Pure Mathematics P1 & P3 Deep Concept Coverage",
      "Mechanics M1 Kinematics, Forces & Energy",
      "10-Year Topical Past Paper Solving Sessions",
      "Examiner Report & Mark-Scheme Precision Training",
    ],
    capacityLabel: "Batch size",
    capacityHighlight: "Small group (max 6 students)",
    filledSeats: 4,
    totalSeats: 6,
    fee: 4500,
    feeType: "Negotiable",
    ctaLabel: "View Syllabus",
    image: "/images/banner.png",
    startDate: "Next Friday",
    classDuration: "90 mins",
    studyMaterials: "Topical Past Paper PDFs",
    tutor: {
      name: "Anisul Karim",
      initials: "AK",
      qualification: "IUT ME '20 • Edexcel Specialist",
      rating: 4.9,
      reviewsCount: 48,
      studentsMentored: "80+ Students",
      responseRate: "95%",
      bio: "Anisul specializes in Cambridge CAIE and Edexcel Mathematics & Mechanics, helping English medium students secure A* grades with systematic past-paper practice.",
    },
  },
  {
    id: "ml-ssc-sci-2026",
    batchCode: "ML-SSC-2026",
    category: "SSC Science",
    subject: "General Science, Higher Math & Physics",
    classLevel: "SSC (Class 9-10)",
    title: "SSC 2026 General Science, Higher Math & Physics Concept Builder",
    mode: "Hybrid",
    modeDetail: "Hybrid (Mirpur 10 / Online)",
    location: "Mirpur 10",
    schedule: "3 Days/week (Mon, Wed, Fri • 05:00 PM)",
    syllabusSummary:
      "Board question bank mastery with weekly CQ & MCQ exams modeled on Dhaka Board.",
    syllabusTopics: [
      "SSC Physics & Higher Math Foundation Chapters",
      "Chapter-by-Chapter Board CQ & MCQ Practice",
      "Weekly Progress Reports for Parents",
      "Pre-Test & SSC Model Test Preparation",
    ],
    capacityLabel: "Batch Timeline",
    capacityHighlight: "Starts next Sunday",
    filledSeats: 8,
    totalSeats: 12,
    fee: 3800,
    feeType: "Fixed Fee",
    ctaLabel: "View Details",
    image: "/images/banner.png",
    startDate: "Next Sunday",
    classDuration: "80 mins",
    studyMaterials: "16 Chapter Handouts Included",
    tutor: {
      name: "Kazi Imtiaz",
      initials: "KI",
      qualification: "DU Physics • Top Academician",
      rating: 4.7,
      reviewsCount: 39,
      studentsMentored: "75+ Students",
      responseRate: "94%",
      bio: "Studying Physics at the University of Dhaka, Kazi Imtiaz makes SSC science and math intuitive and engaging for Class 9 and 10 learners.",
    },
  },
];

export function getTuitionById(id: string): TuitionBatch | undefined {
  return TUITION_BATCHES.find((batch) => batch.id === id);
}

