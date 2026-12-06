
"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function HeroSection() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  function handleSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    router.push(trimmed ? `/tutions?q=${encodeURIComponent(trimmed)}` : "/tutions");
  }

  const popularSubjects = [
    "Mathematics",
    "Physics",
    "Programming",
    "IELTS",
  ];

  const features = [
    "Admin-approved listings",
    "Online and home tuition",
    "Live application status",
  ];

  return (
    <section className="w-full overflow-hidden bg-[#f8f9fc]">
      <div className="mx-auto grid min-h-[460px] max-w-[1440px] items-center gap-10 px-6 py-12 sm:px-8 lg:grid-cols-2 lg:gap-12 lg:px-10 lg:py-14">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-10 w-full max-w-[590px]"
        >

          {/* Verified Badge */}
          <Badge className="mb-5 rounded-full border-0 bg-[#d9f6eb] px-3 py-1 text-[12px] font-medium text-[#075b43] shadow-none hover:bg-[#d9f6eb]">
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#e99a00]" />
            Verified tutors · Online and offline
          </Badge>

          {/* Heading */}
          <h1 className="text-[38px] font-bold leading-[1.16] tracking-[-1.8px] text-[#101a30] sm:text-[46px] lg:text-[44px] xl:text-[46px]">
            Find Your{" "}
            <span className="relative inline-block">
              Ideal Tutor or
              <span className="absolute -bottom-1 left-0 h-[4px] w-full rounded-full bg-[#ed8200]" />
            </span>{" "}
            Mentorship Batch Today
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-[490px] text-[15px] leading-[1.7] text-[#46536a] sm:text-base">
            Search approved tuition listings by subject, class level, mode
            and monthly budget. Apply in one click and track every
            application in real time.
          </p>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="mt-5 flex h-[52px] w-full max-w-[455px] items-center gap-2 rounded-xl border border-[#e7e9ee] bg-white p-1.5 shadow-sm"
          >
            <Search className="ml-2 h-5 w-5 shrink-0 text-[#758096]" />

            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search subject, class level or tutor"
              className="h-full min-w-0 border-0 bg-transparent px-1 text-[15px] text-[#26334a] shadow-none placeholder:text-[#8993a5] focus-visible:ring-0 focus-visible:ring-offset-0"
            />

            <Button
              type="submit"
              className="h-full shrink-0 rounded-lg bg-[#003c2b] px-4 text-[12px] font-semibold text-white hover:bg-[#07543e] sm:px-5 sm:text-[13px]"
            >
              Search Tuitions
            </Button>
          </form>

          {/* Popular Subjects */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[13px] text-[#758096]">
              Popular:
            </span>

            {popularSubjects.map((subject) => (
              <Badge
                key={subject}
                variant="secondary"
                onClick={() =>
                  router.push(`/tutions?q=${encodeURIComponent(subject)}`)
                }
                className="cursor-pointer rounded-md border-0 bg-[#e9edff] px-3 py-1.5 text-[12px] font-medium text-[#263c88] shadow-none hover:bg-[#dce3ff]"
              >
                {subject}
              </Badge>
            ))}
          </div>

          {/* Trust Features */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-2"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 fill-[#17664e] text-white" />

                <span className="whitespace-nowrap text-[13px] font-medium text-[#15243a]">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Banner Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto flex w-full max-w-[490px] items-center justify-center lg:ml-auto lg:mr-0"
        >

          {/* Green Decorative Shape */}
          <div className="absolute -right-3 -top-5 h-[145px] w-[145px] rotate-[-6deg] rounded-[24px] bg-[#174536]" />

          {/* Orange Decorative Shape */}
          <div className="absolute -bottom-5 -left-4 h-[105px] w-[105px] rotate-[12deg] rounded-[22px] bg-[#d76800]" />

          {/* Image Container */}
          <div className="relative z-10 w-full rounded-[28px] border border-[#dce5df] bg-[#e9efeb] p-[15px] shadow-md sm:p-[18px]">

            <div className="relative aspect-[1.22/1] w-full overflow-hidden rounded-[15px]">
              <Image
                src="/images/banner.png"
                alt="Tutor helping a student study in a classroom"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}