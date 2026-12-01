
"use client";

import { useState } from "react";

import {
  Search,
  UserRoundCheck,
  Send,
  GraduationCap,
  UserPlus,
  ClipboardList,
  Users,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

// Step type
type Step = {
  number: string;
  title: string;
  description: string;
  footer: string;
  icon: LucideIcon;
};

// Student Journey
const studentSteps: Step[] = [
  {
    number: "01",
    title: "Search & Filter",
    description:
      "Find suitable tuition opportunities by subject, class, curriculum, learning mode, and location. Narrow down your options based on your academic needs and budget.",
    footer: "Personalized Tuition Discovery",
    icon: Search,
  },
  {
    number: "02",
    title: "Review Tutor Profiles",
    description:
      "Explore tutor profiles, academic qualifications, teaching experience, subjects, and tuition details to find someone who matches your learning requirements.",
    footer: "Informed Tutor Selection",
    icon: UserRoundCheck,
  },
  {
    number: "03",
    title: "Apply & Connect",
    description:
      "Submit your application for a suitable tuition opportunity. Track its progress and connect with the tutor once your application is accepted.",
    footer: "Simple Application Process",
    icon: Send,
  },
  {
    number: "04",
    title: "Start Your Learning Journey",
    description:
      "Finalize your learning arrangements with the tutor, follow your agreed schedule, and manage your tuition experience with confidence.",
    footer: "A Better Learning Experience",
    icon: GraduationCap,
  },
];

// Tutor Journey
const tutorSteps: Step[] = [
  {
    number: "01",
    title: "Create Your Profile",
    description:
      "Sign up as a tutor and build your professional profile with your academic qualifications, educational background, teaching experience, and areas of expertise.",
    footer: "Professional Tutor Profile",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Post Tuition Opportunities",
    description:
      "Create detailed tuition listings with your preferred subjects, class levels, learning mode, location, schedule, and expected monthly salary. Submit your listing for admin approval.",
    footer: "Easy Tuition Management",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Review Student Applications",
    description:
      "Receive applications from interested students, review their information, evaluate suitable candidates, and accept or reject applications from your tutor dashboard.",
    footer: "Application Management",
    icon: Users,
  },
  {
    number: "04",
    title: "Connect, Teach & Grow",
    description:
      "Connect with selected students, coordinate learning arrangements, manage your tuition opportunities, and grow your teaching journey through MentorLagbe.",
    footer: "Grow Your Teaching Journey",
    icon: TrendingUp,
  },
];

export default function HowItWorksSection() {
  const [activeTab, setActiveTab] = useState("students");

  const isStudent = activeTab === "students";

  const currentSteps = isStudent ? studentSteps : tutorSteps;

  return (
    <section className="w-full bg-[#f0f2ff] px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-7 text-center sm:mb-8">

          <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-[#286d58] sm:text-sm">
            STEP-BY-STEP GUIDANCE
          </p>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#101b35] sm:text-3xl lg:text-[34px]">
            {isStudent
              ? "How MentorLagbe Works"
              : "Share Your Knowledge with MentorLagbe"}
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#63708c] sm:text-base">
            {isStudent
              ? "A seamless, reliable process designed to help students and parents find the right tutor with confidence."
              : "A simple and transparent process to showcase your expertise, connect with students, and grow your tutoring journey."}
          </p>

        </div>

        {/* Centered Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
        >
          <div className="mb-8 flex w-full justify-center sm:mb-10">

            <TabsList className="mx-auto grid h-12 w-full max-w-[440px] grid-cols-2 items-center gap-1 rounded-2xl border-0 bg-[#e8ecfc] p-1.5 shadow-[0_2px_10px_rgba(16,27,53,0.03)] group-data-horizontal/tabs:h-12">

              {/* Students Tab */}
              <TabsTrigger
                value="students"
                className="h-full min-w-0 whitespace-nowrap rounded-xl border-0 bg-transparent px-3 font-sans text-[13px] font-medium text-[#52617c] shadow-none transition-all duration-200 hover:text-[#101b35] data-active:bg-white data-active:font-semibold data-active:text-[#101b35] data-active:shadow-[0_1px_4px_rgba(16,27,53,0.08)] sm:px-5 sm:text-sm"
              >
                For Students & Parents
              </TabsTrigger>

              {/* Tutors Tab */}
              <TabsTrigger
                value="tutors"
                className="h-full min-w-0 whitespace-nowrap rounded-xl border-0 bg-transparent px-3 font-sans text-[13px] font-medium text-[#52617c] shadow-none transition-all duration-200 hover:text-[#101b35] data-active:bg-white data-active:font-semibold data-active:text-[#101b35] data-active:shadow-[0_1px_4px_rgba(16,27,53,0.08)] sm:px-5 sm:text-sm"
              >
                For Tutors & Mentors
              </TabsTrigger>

            </TabsList>

          </div>

          {/* Journey Label */}
          <div className="mb-5 text-center">
            <span className="inline-block rounded-full bg-[#dcebe4] px-4 py-1.5 text-xs font-semibold text-[#286d58]">
              {isStudent ? "Student Journey" : "Tutor Journey"}
            </span>
          </div>

          {/* Step Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 xl:grid-cols-4">

            {currentSteps.map((step) => {
              const Icon = step.icon;

              return (
                <Card
                  key={step.number}
                  className="group min-h-[245px] rounded-xl border border-white/80 bg-white shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd9d3] hover:shadow-md"
                >
                  <CardContent className="flex h-full flex-col p-5 sm:p-6">

                    {/* Number Circle */}
                    <div className="mb-4 flex size-10 shrink-0 items-center justify-center rounded-full bg-[#194b3e] text-sm font-bold text-white transition-colors group-hover:bg-[#286d58]">
                      {step.number}
                    </div>

                    {/* Step Title */}
                    <h3 className="mb-2 text-base font-bold leading-snug text-[#14213d] sm:text-lg">
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm leading-[1.75] text-[#65718a]">
                      {step.description}
                    </p>

                    {/* Footer */}
                    <div className="mt-auto flex items-center gap-2 pt-5 text-[13px] font-semibold text-[#286d58]">
                      <Icon
                        className="size-4 shrink-0"
                        strokeWidth={2}
                      />

                      <span>{step.footer}</span>
                    </div>

                  </CardContent>
                </Card>
              );
            })}

          </div>
        </Tabs>

      </div>
    </section>
  );
}