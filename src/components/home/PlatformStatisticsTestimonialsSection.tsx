
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Check } from "lucide-react";

const statistics = [
  {
    value: "14,500+",
    label: "Satisfied Students",
  },
  {
    value: "4,800+",
    label: "Verified University Tutors",
  },
  {
    value: "98.4%",
    label: "Grade Improvement Rate",
  },
  {
    value: "35,000+",
    label: "Tuition Hours Delivered",
  },
];

const testimonials = [
  {
    quote:
      "Finding a trustworthy female tutor for my daughter's O-Level Physics in Banani was stressful until MentorLagbe. We attended the free demo class, and Sabiba ma'am has been wonderful. Her grades improved from C to A in two terms.",
    name: "Mrs. Selina Akhtar",
    role: "Parent of O-Level Student, Banani",
    subject: "CAIE Physics Batch",
    initials: "SA",
    avatar: "bg-orange-100 text-orange-700",
  },
  {
    quote:
      "The BUET math batch under Engr. Rahat solved my fear of calculus completely. The interactive board solves sessions and weekly formula sheets made HSC preparation predictable and fun. Got GPA 5.00 in Board!",
    name: "Nabil Zubair",
    role: "Notre Dame College, HSC '24",
    subject: "Higher Math Masterclass",
    initials: "NZ",
    avatar: "bg-blue-100 text-blue-700",
  },
  {
    quote:
      "As a tutor, MentorLagbe Pro transformed my earnings. 0% platform commission and automated Stripe monthly invoices mean zero awkward fee reminders to parents. I run three full batches seamlessly.",
    name: "Mahfuz Hasan",
    role: "HSC Chemistry Dept + Pro Mentor",
    subject: "HSC Chemistry Batches",
    initials: "MH",
    avatar: "bg-slate-200 text-slate-700",
  },
];

export default function PlatformStatisticsTestimonialsSection() {
  return (
    <section className="w-full overflow-hidden bg-[#f2f3ff]">
      <div className="mx-auto max-w-[1440px] px-4 pb-10 pt-8 sm:px-6 md:px-8 lg:px-10">

        {/* Statistics Section */}
        <div className="grid grid-cols-2 gap-5 rounded-xl bg-[#174936] px-4 py-6 text-center sm:grid-cols-4 sm:gap-3 sm:px-6 md:py-7">
          {statistics.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center gap-1">
              <h3 className="text-2xl font-bold tracking-tight text-[#b5f3d6] sm:text-3xl lg:text-[34px]">
                {stat.value}
              </h3>
              <p className="text-[11px] font-medium text-[#b5e6d0] sm:text-xs md:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials Section */}
        <div className="pb-8 pt-8 sm:pt-10 md:pb-10 md:pt-12">
          <div className="mb-6 text-center sm:mb-8">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[#174936] sm:text-xs">
              Verified Student & Parent Stories
            </p>

            <h2 className="text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl md:text-[34px]">
              Trusted by Families Across Bangladesh
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.name}
                className="flex h-full flex-col rounded-xl border-0 bg-white shadow-none"
              >
                <CardContent className="flex flex-1 flex-col p-5 sm:p-5 md:p-6">
                  {/* Star Rating */}
                  <div
                    className="mb-4 flex gap-1 text-base leading-none text-[#ff8a32]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span key={index}>★</span>
                    ))}
                  </div>

                  {/* Testimonial */}
                  <p className="flex-1 text-sm italic leading-relaxed text-[#344054] sm:text-[14px] md:text-[15px]">
                    "{testimonial.quote}"
                  </p>

                  {/* User Information */}
                  <div className="mt-5 flex items-center gap-3">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarImage src="" alt={testimonial.name} />
                      <AvatarFallback
                        className={`text-xs font-bold ${testimonial.avatar}`}
                      >
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <h4 className="truncate text-xs font-bold text-[#101828] sm:text-sm">
                        {testimonial.name}
                      </h4>
                      <p className="text-[10px] leading-relaxed text-[#475467] sm:text-[11px]">
                        {testimonial.role}
                      </p>
                      <p className="text-[10px] leading-relaxed text-[#475467] sm:text-[11px]">
                        {testimonial.subject}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="bg-[#174936] px-4 py-10 text-center sm:px-6 sm:py-12 md:py-14">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-[34px]">
            Ready to Excel in Your Academics or Grow Your Tuition Career?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#b5d9c9] sm:text-base">
            Join over 14,000 learners and 4,800 verified mentors on Bangladesh's
            most reliable tuition network. Free trial class guaranteed with
            every enrollment.
          </p>

          {/* CTA Buttons */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button className="h-11 w-full rounded-md bg-[#ff8b22] px-8 text-sm font-semibold text-white hover:bg-[#ed7915] sm:w-auto">
              Find a Tutor Now
            </Button>

            <Button
              variant="secondary"
              className="h-11 w-full rounded-md bg-[#315b4b] px-8 text-sm font-semibold text-white hover:bg-[#3d6b58] sm:w-auto"
            >
              Become a Verified Tutor
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[10px] font-medium text-[#b5d9c9] sm:text-xs">
            <span className="flex items-center gap-1">
              <Check size={13} />
              No Long-term Contract
            </span>

            <span className="flex items-center gap-1">
              <Check size={13} />
              Stripe Protected
            </span>

            <span className="flex items-center gap-1">
              <Check size={13} />
              Verified Teachers Only
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}