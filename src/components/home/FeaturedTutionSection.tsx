
"use client";

import {
  BookOpen,
  CalendarDays,
  ChevronRight,
  Code2,
  GraduationCap,
  Home,
  MapPin,
  MessageSquare,
  Monitor,
  Star,
  Users,
  Video,
  Wallet,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchTutions, type DbTuition } from "@/lib/actions/tuition";

const tuitionData = [
  {
    id: 1,
    subject: "Higher Mathematics",
    type: "Online Batch",
    category: "online",
    title: "HSC 2025 Higher Math Masterclass & Board Solves",
    description:
      "Class Level: HSC 1st & 2nd Year (Bangla & English Version)",
    features: [
      { icon: Monitor, text: "Zoom Interactive • 3 Days/Week" },
      { icon: Video, text: "Live Doubt Clearing" },
    ],
    tutor: "Engr. Rahat Hasan",
    qualification: "BUET EEE • 5+ Years Exp",
    initials: "RH",
    rating: "4.9",
    students: "48 students",
    extra: "Stripe Monthly Escrow",
    price: "3,500",
    period: "/monthly",
    color: "bg-emerald-100 text-emerald-700",
    avatar: "bg-orange-100",
  },
  {
    id: 2,
    subject: "Physics",
    type: "Home Tuition",
    category: "home",
    title: "Cambridge O & A-Level Physics Intensive Care",
    description:
      "Class Level: Edexcel / CAIE & A-Level Candidates",
    features: [
      { icon: MapPin, text: "In-Person Offline" },
      { icon: MapPin, text: "Gulshan, Banani & Baridhara Area" },
    ],
    tutor: "Sabiha Tabassum",
    qualification: "IBA DU • Ex-Mastermind Faculty",
    initials: "ST",
    rating: "5.0",
    students: "32 students",
    extra: "3 Slots Left",
    price: "12,000",
    period: "/monthly",
    color: "bg-orange-100 text-orange-700",
    avatar: "bg-teal-100",
  },
  {
    id: 3,
    subject: "Computer Science",
    type: "Online Batch",
    category: "online",
    title: "Full-Stack Web Development & Python for Teens",
    description:
      "Class Level: Class 8–12 Programming Beginners",
    features: [
      { icon: Code2, text: "GitHub Repos + Real Projects" },
      { icon: GraduationCap, text: "Certificate of Completion" },
    ],
    tutor: "Ariful Islam",
    qualification: "Software Engineer, Chaldal",
    initials: "AI",
    rating: "4.95",
    students: "64 students",
    extra: "Recorded Sessions",
    price: "4,000",
    period: "/monthly",
    color: "bg-emerald-100 text-emerald-700",
    avatar: "bg-blue-100",
  },
  {
    id: 4,
    subject: "Biology",
    type: "Hybrid Batch",
    category: "online",
    title: "Comprehensive Medical Biology & GK Prep Batch",
    description:
      "Class Level: HSC 2nd Year & Medical Aspirants (MBBS/DGHS)",
    features: [
      { icon: BookOpen, text: "Online Lectures" },
      { icon: CalendarDays, text: "Weekly Offline Mock Exams in Farmgate" },
    ],
    tutor: "Dr. Farhan Naz",
    qualification: "DMC K-76 • Resident Doctor",
    initials: "FN",
    rating: "4.9",
    students: "51 students",
    extra: "DMC Notes Included",
    price: "4,500",
    period: "/monthly",
    color: "bg-emerald-100 text-emerald-700",
    avatar: "bg-orange-100",
  },
  {
    id: 5,
    subject: "English / IELTS",
    type: "Micro Batch",
    category: "online",
    title: "IELTS Academic 7.5+ Band Target Mentorship",
    description:
      "Class Level: College Students & Study Abroad Seekers",
    features: [
      { icon: Users, text: "Max 6 Students" },
      { icon: MessageSquare, text: "1-on-1 Mock Speaking & Writing Feedback" },
    ],
    tutor: "Kazi Mahir",
    qualification: "IELTS 8.5 • British Council Certified",
    initials: "KM",
    rating: "5.0",
    students: "89 students",
    extra: "Mock Test Included",
    price: "6,000",
    period: "/monthly",
    color: "bg-orange-100 text-orange-700",
    avatar: "bg-indigo-100",
  },
  {
    id: 6,
    subject: "General Science & Math",
    type: "Home Tuition",
    category: "home",
    title: "Class 9–10 General Science & Math Foundation",
    description:
      "Class Level: SSC 2026 Batch (Govt Lab / St. Joseph)",
    features: [
      { icon: Home, text: "Home Tuition" },
      { icon: MapPin, text: "Dhanmondi, Lalmatia & Green Road Area" },
    ],
    tutor: "Shahriar Kabir",
    qualification: "DU Physics Dept. • 3+ Years Exp",
    initials: "SK",
    rating: "4.88",
    students: "27 students",
    extra: "Individual Attention",
    price: "9,000",
    period: "/monthly",
    color: "bg-emerald-100 text-emerald-700",
    avatar: "bg-amber-100",
  },
];

const tabs = [
  { label: "All Listings", value: "all" },
  { label: "Online Batches", value: "online" },
  { label: "Home Tuition", value: "home" },
  { label: "HSC Special", value: "hsc" },
  { label: "O/A Level", value: "level" },
];

function mapDbFeatured(doc: DbTuition) {
  const modeLower = doc.mode.toLowerCase();
  const isHome = modeLower !== "online";
  const initials =
    doc.tutorName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() ?? "")
      .join("") || "VT";

  return {
    id: doc.id,
    subject: doc.subject,
    type: modeLower === "online" ? "Online Batch" : modeLower === "hybrid" ? "Hybrid Batch" : "Home Tuition",
    category: modeLower === "online" ? "online" : "home",
    title: doc.title,
    description: `Class Level: ${doc.classLevel}`,
    features: [
      {
        icon: isHome ? MapPin : Monitor,
        text: doc.location ? `${doc.mode} • ${doc.location}` : doc.mode,
      },
      {
        icon: CalendarDays,
        text: `${doc.daysPerWeek || 3} Days/Week${doc.timing ? ` • ${doc.timing}` : ""}`,
      },
    ],
    tutor: doc.tutorName || "Verified Tutor",
    qualification: "Verified Mentor • MentorLagbe",
    initials,
    rating: "4.9",
    students: "Approved Batch",
    extra: doc.feeType === "negotiable" ? "Negotiable" : "Fixed Fee",
    price: Number(doc.monthlyFee || 0).toLocaleString(),
    period: "/monthly",
    color: "bg-emerald-100 text-emerald-700",
    avatar: "bg-teal-100",
  };
}

export default function FeaturedTutionSection() {
  const [activeTab, setActiveTab] = useState("all");
  const [liveItems, setLiveItems] = useState<ReturnType<typeof mapDbFeatured>[]>([]);

  useEffect(() => {
    let active = true;
    void (async () => {
      const docs = await fetchTutions("approved");
      if (!active) return;
      const activeApproved = docs.filter((d) => d.isActive !== false).slice(0, 6);
      setLiveItems(activeApproved.map(mapDbFeatured));
    })();
    return () => {
      active = false;
    };
  }, []);

  const sourceList = liveItems.length > 0 ? liveItems : tuitionData;

  const filteredTuitions = sourceList.filter((item) => {
    if (activeTab === "all") return true;

    if (activeTab === "hsc")
      return /hsc/i.test(
        `${item.subject} ${item.title} ${item.description}`
      );

    if (activeTab === "level")
      return /cambridge|edexcel|igcse|caie|a-level|o-level/i.test(
        `${item.subject} ${item.title} ${item.description}`
      );

    return item.category === activeTab;
  });

  return (
    <section className="bg-[#f8f9ff] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-[1280px]">

        {/* Header Section */}
        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-[550px]">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#187c69]">
              VERIFIED & MODERATED LISTINGS
            </p>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#111c35] sm:text-4xl">
              Featured Tuition & Mentorship{" "}
              <br className="hidden sm:block" />
              Batches
            </h1>

            <p className="mt-3 max-w-[500px] text-sm leading-6 text-slate-500">
              Hand-picked, admin-approved listings from verified
              educators ready for demo session and enrollment.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="w-full overflow-x-auto pb-1 lg:w-auto">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="w-max min-w-full lg:min-w-0"
            >
              <TabsList className="h-12 rounded-xl bg-[#e9edff] p-1">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="rounded-lg px-3.5 text-[13px] font-medium text-slate-600 sm:text-sm data-[state=active]:bg-white data-[state=active]:text-[#1767d1] data-[state=active]:shadow-sm"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Tuition Cards Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {filteredTuitions.map((item) => (
            <Card
              key={item.id}
              className="group flex h-full flex-col rounded-xl border border-[#e8eaf0] bg-white shadow-none transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <CardContent className="flex-1 p-5 sm:p-6">

                {/* Subject and Tuition Type */}
                <div className="mb-4 flex items-center justify-between gap-2">
                  <Badge
                    className={`${item.color} rounded-full border-0 px-3 py-1.5 text-xs font-semibold`}
                  >
                    {item.subject}
                  </Badge>

                  <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-slate-600">
                    {item.category === "home" ? (
                      <Home className="h-3.5 w-3.5" />
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-700" />
                    )}
                    {item.type}
                  </span>
                </div>

                {/* Title */}
                <h3 className="min-h-[48px] text-base font-bold leading-snug text-[#17233d] sm:text-[17px]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-2 min-h-[42px] text-sm leading-6 text-slate-500">
                  {item.description}
                </p>

                {/* Features */}
                <div className="mt-4 space-y-3 rounded-lg bg-[#f0f3ff] px-4 py-4">
                  {item.features.map((feature, index) => {
                    const Icon = feature.icon;

                    return (
                      <div
                        key={index}
                        className="flex items-start gap-2.5 text-[13px] leading-5 text-[#53647e] sm:text-sm"
                      >
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#277c85]" />
                        <span>{feature.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Tutor Information */}
                <div className="mt-5 flex items-center gap-3">
                  <Avatar className="h-11 w-11 border border-slate-100">
                    <AvatarFallback
                      className={`${item.avatar} text-sm font-bold text-slate-700`}
                    >
                      {item.initials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0">
                    <h4 className="truncate text-sm font-bold text-[#18243b]">
                      {item.tutor}
                    </h4>
                    <p className="mt-0.5 truncate text-[13px] text-slate-500">
                      {item.qualification}
                    </p>
                  </div>
                </div>

                {/* Rating and Extra Information */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-slate-200 pt-4">
                  <div className="flex items-center gap-1.5 text-[13px] text-orange-600">
                    <Star className="h-3.5 w-3.5 fill-orange-500 text-orange-500" />
                    <span className="font-semibold">{item.rating}</span>
                    <span>({item.students})</span>
                  </div>

                  <span className="text-[13px] text-slate-500">
                    {item.extra}
                  </span>
                </div>
              </CardContent>

              {/* Price and Button */}
              <CardFooter className="flex items-end justify-between px-5 pb-5 pt-0 sm:px-6 sm:pb-6">
                <div>
                  <p className="text-[13px] font-medium text-slate-500">
                    Fee
                  </p>

                  <div className="mt-1 flex items-baseline gap-1">
                    <Wallet className="h-4 w-4 text-[#17233d]" />

                    <span className="text-lg font-bold text-[#14213b]">
                      ৳ {item.price}
                    </span>

                    <span className="text-[13px] text-slate-500">
                      {item.period}
                    </span>
                  </div>
                </div>

                <Link
                  href={
                    typeof item.id === "string"
                      ? `/tutions/${item.id}`
                      : "/tutions"
                  }
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-[#a8efcd] px-5 text-sm font-semibold text-[#075b42] transition-colors hover:bg-[#8de6bc]"
                >
                  View Details
                </Link>
              </CardFooter>
            </Card>
          ))}

        </div>

        {filteredTuitions.length === 0 && (
          <p className="mt-5 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-500">
            No listings found in this category yet. Check back soon.
          </p>
        )}

        {/* Explore Button */}
        <div className="mt-8 flex justify-center">
          <Link
            href="/tutions"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-[#e1e8ff] px-7 text-sm font-semibold text-[#244c9b] transition-colors hover:bg-[#d3ddff]"
          >
            Explore All Approved Tuitions
            <ChevronRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}