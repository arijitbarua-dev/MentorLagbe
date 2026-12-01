
"use client";

import {
  Sigma,
  FlaskConical,
  Languages,
  SquareTerminal,
  Microscope,
  ChartNoAxesCombined,
  Smile,
  BookOpen,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

const subjects = [
  {
    title: "Higher Mathematics",
    description: "Class 9-12 NCTB, Engineering Prep & Olympiad Math",
    batches: "1,240 Batches",
    fee: "3.5k",
    icon: Sigma,
    color: "bg-[#A9EFCB]",
  },
  {
    title: "Physics & Chemistry",
    description: "SSC/HSC & Cambridge IGCSE / CAIE A-Levels",
    batches: "980 Batches",
    fee: "4.0k",
    icon: FlaskConical,
    color: "bg-[#FFD8BD]",
  },
  {
    title: "English & IELTS / SAT",
    description: "Academic English, Spoken Mastery & Study Abroad Target",
    batches: "1,450 Batches",
    fee: "5.0k",
    icon: Languages,
    color: "bg-[#BCEBD2]",
  },
  {
    title: "Computer Science & Coding",
    description: "Python, HSC ICT syllabus, Web Development & C++",
    batches: "620 Batches",
    fee: "3.8k",
    icon: SquareTerminal,
    color: "bg-[#DFE5FF]",
  },
  {
    title: "Biology & Medical Prep",
    description: "Botany, Zoology & Medical Admission Mentorship",
    batches: "540 Batches",
    fee: "4.5k",
    icon: Microscope,
    color: "bg-[#A9EFCB]",
  },
  {
    title: "Accounting & Business",
    description: "BBA Foundation, CAIE Commerce & Economics",
    batches: "410 Batches",
    fee: "4.0k",
    icon: ChartNoAxesCombined,
    color: "bg-[#DDE3FA]",
  },
  {
    title: "Primary & Junior Care",
    description: "Class 1 to All Subjects, Homework Support & Care",
    batches: "890 Tutors",
    fee: "6.0k",
    icon: Smile,
    color: "bg-[#A8D5BE]",
  },
  {
    title: "Bangla & General Science",
    description: "NCTB Board Grammar, Literature & Integrated Science",
    batches: "650 Tutors",
    fee: "3.2k",
    icon: BookOpen,
    color: "bg-[#FFB779]",
  },
];

export default function SubjectsSection() {
  return (
    <section className="w-full bg-[#F1F3FF] px-5 py-10 sm:px-6 lg:px-6 lg:py-12">
      <div className="mx-auto w-full max-w-[1440px]">

        {/* Section Header */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div className="max-w-[520px]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.04em] text-[#00765F]">
              Academic Pathways
            </p>

            <h2 className="text-2xl font-bold leading-tight tracking-[-0.8px] text-[#111827] sm:text-3xl lg:text-[32px]">
              Popular Subjects & Mentorship Tracks
            </h2>

            <p className="mt-2 text-[14px] leading-[22px] text-[#526078] sm:text-[15px]">
              Explore high-demand academic curriculums and skill tracks
              taught by top-tier university mentors.
            </p>
          </div>

          <a
            href="#subjects"
            className="mb-1 inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#006B57] transition-colors hover:text-[#004D40]"
          >
            View All 38 Subjects
            <span aria-hidden="true">→</span>
          </a>

        </div>

        {/* Subjects Grid */}
        <div
          id="subjects"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {subjects.map((subject) => {
            const Icon = subject.icon;

            return (
              <Card
                key={subject.title}
                className="group min-h-[200px] rounded-[11px] border border-[#E9ECF5] bg-white shadow-none transition-all duration-200 hover:-translate-y-1 hover:border-[#C8D6E8] hover:shadow-md"
              >
                <CardContent className="flex h-full min-h-[200px] flex-col p-5">

                  {/* Icon */}
                  <div
                    className={`mb-4 flex h-[42px] w-[42px] items-center justify-center rounded-[8px] ${subject.color}`}
                  >
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                      className="text-[#102B30]"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-semibold leading-[22px] text-[#101828]">
                    {subject.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-1 text-sm leading-[21px] text-[#526078]">
                    {subject.description}
                  </p>

                  {/* Bottom Statistics */}
                  <div className="mt-auto flex items-center justify-between gap-2 pt-6">
                    <span className="whitespace-nowrap text-xs font-medium text-[#006B57]">
                      {subject.batches}
                    </span>

                    <span className="whitespace-nowrap text-xs font-medium text-[#111827]">
                      Avg. ৳ {subject.fee}/monthly
                    </span>
                  </div>

                </CardContent>
              </Card>
            );
          })}
        </div>

      </div>
    </section>
  );
}