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
  fee: number;
  feeType: FeeType;
  ctaLabel: "View Details";
  image: string;
  startDate: string;
  classDuration: string;
  studyMaterials: string;
  tutor: {
    name: string;
    email?: string;
    image?: string;
    initials: string;
    qualification: string;
    rating: number;
    reviewsCount: number;
    studentsMentored: string;
    responseRate: string;
    bio: string;
  };
}

export const TUITION_BATCHES: TuitionBatch[] = [];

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
  tutorEmail?: string;
  tutorImage?: string;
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
    fee: Number(doc.monthlyFee) || 0,
    feeType: doc.feeType === "negotiable" ? "Negotiable" : "Fixed Fee",
    ctaLabel: "View Details",
    image: doc.bannerImage || "/images/banner.png",
    startDate: "Flexible Start",
    classDuration: "90 mins",
    studyMaterials: "Curated Notes Included",
    tutor: {
      name: doc.tutorName || "Verified Tutor",
      email: doc.tutorEmail || "",
      image: doc.tutorImage || "",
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