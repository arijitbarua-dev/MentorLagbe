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
  ctaLabel: "View Details";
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

/** Converts a MongoDB `tutions` document into the UI `TuitionBatch` shape. */
export function mapDbTuitionToBatch(doc: {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: string;
  location: string;
  timing?: string;
  monthlyFee: number;
  feeType?: "fixed" | "negotiable";
  daysPerWeek: number;
  bannerImage?: string;
  description: string;
  tutorName: string;
}): TuitionBatch {
  const normalizedMode: DeliveryMode =
    doc.mode.toLowerCase() === "online"
      ? "Online Live"
      : doc.mode.toLowerCase() === "hybrid"
        ? "Hybrid"
        : "In-Person";

  const initials = doc.tutorName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("") || "VT";

  const scheduleParts = [`${doc.daysPerWeek || 3} Days/week`];
  if (doc.timing) scheduleParts.push(doc.timing);

  return {
    id: doc.id,
    batchCode: `ML-${doc.id.slice(-6).toUpperCase()}`,
    category: doc.subject || "Tuition Batch",
    subject: doc.subject,
    classLevel: doc.classLevel,
    title: doc.title,
    mode: normalizedMode,
    modeDetail: doc.location
      ? `${normalizedMode} (${doc.location})`
      : normalizedMode,
    location: doc.location || (normalizedMode === "Online Live" ? "Online" : "Dhaka"),
    schedule: scheduleParts.join(" • "),
    syllabusSummary: doc.description,
    syllabusTopics: [
      `${doc.subject} core concepts & problem solving`,
      `Tailored for ${doc.classLevel}`,
      `Weekly progress tracking & assessments`,
      `Interactive Q&A and doubt clearing`,
    ],
    capacityLabel: "Batch status",
    capacityHighlight: "Open for enrollment",
    filledSeats: 1,
    totalSeats: 10,
    fee: Number(doc.monthlyFee) || 0,
    feeType: doc.feeType === "negotiable" ? "Negotiable" : "Fixed Fee",
    ctaLabel: "View Details",
    image: doc.bannerImage || "/images/banner.png",
    startDate: "Flexible Start",
    classDuration: "90 mins",
    studyMaterials: "Curated Notes Included",
    tutor: {
      name: doc.tutorName || "Verified Tutor",
      initials,
      qualification: "Verified Mentor • MentorLagbe",
      rating: 5.0,
      reviewsCount: 1,
      studentsMentored: "Active Mentor",
      responseRate: "98%",
      bio: doc.description,
    },
  };
}

