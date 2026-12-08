import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  CreditCard,
  GraduationCap,
  LayoutDashboard,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const workflowSteps = [
  {
    step: "01",
    title: "Role-Based Registration",
    description:
      "Sign up as a Student or Tutor via email/password or Google OAuth. Every account starts on the Free plan with tailored dashboard access.",
  },
  {
    step: "02",
    title: "Tuition Creation & Admin Moderation",
    description:
      "Tutors publish subject-wise batches or 1-on-1 mentorship listings with syllabus details and banner images. Admins verify and approve listings before they go live.",
  },
  {
    step: "03",
    title: "Discover, Apply & Connect",
    description:
      "Students search and filter approved tuitions by subject, class level, mode, and location, bookmark favorites, and submit applications in one click.",
  },
  {
    step: "04",
    title: "Real-Time Tracking & Pro Upgrades",
    description:
      "Tutors review applicants and accept or reject requests from their hub, while students track status live and unlock unlimited access with Stripe Pro plans.",
  },
];

const studentBenefits = [
  "Search & filter only Admin-approved, active tuition batches",
  "Compare tutor credentials, ratings, schedule, and monthly fees upfront",
  "Bookmark favorite tuitions (up to 5 on Free, unlimited on Pro)",
  "Apply directly and track Pending, Accepted, or Rejected status in real time",
  "Cancel pending applications anytime from My Applications",
];

const tutorBenefits = [
  "Showcase verified academic background and subject expertise",
  "Post structured tuition batches with custom banner images",
  "Manage incoming student applications with Accept / Reject controls",
  "Toggle listing availability (Active / Closed) or edit posts anytime",
  "Upgrade to Pro Tutor ($15/mo) for unlimited listings & featured placement",
];

const systemCapabilities = [
  {
    icon: ShieldCheck,
    title: "Admin Moderation & Quality Control",
    description:
      "Every tutor listing enters a pending review queue so only verified, policy-compliant tuitions appear publicly on Browse Tuitions.",
  },
  {
    icon: LayoutDashboard,
    title: "Dedicated Role-Based Dashboards",
    description:
      "Separate tailored workspaces for Students, Tutors, and Admins with real-time stats, CRUD controls, and role-guarded routes.",
  },
  {
    icon: Lock,
    title: "Secure Authentication & Role Guards",
    description:
      "Powered by BetterAuth, MongoDB session tokens, and Express role middlewares (Student, Tutor, Admin) protecting every API endpoint.",
  },
  {
    icon: CreditCard,
    title: "Stripe Checkout Integration",
    description:
      "Seamless Stripe Checkout for Pro Student ($10/mo) and Pro Tutor ($15/mo) upgrades with automatic database plan sync and receipts.",
  },
  {
    icon: Bookmark,
    title: "Bookmarks & Saved Tuitions",
    description:
      "Students can save promising tuition batches to their Saved Tuitions dashboard tab for quick comparison before applying.",
  },
  {
    icon: Sparkles,
    title: "Cloud Profile & Banner Uploads",
    description:
      "Direct image uploading for tutor tuition banners and user profile avatars with automatic cloud hosting.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-full flex-col bg-[#f6f8fb]">
      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-[#e5e9f2] bg-white px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dff5eb] px-3.5 py-1 text-xs font-semibold text-[#0c5c43]">
              <BadgeCheck className="size-3.5" />
              Smart Tuition &amp; Mentorship Platform
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#101828] sm:text-5xl">
              Connecting Verified Mentors with{" "}
              <span className="text-[#0b3d2c]">Ambitious Students</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#526077] sm:text-base">
              MentorLagbe is a unified EdTech platform built to solve both sides
              of private tuition and mentorship — helping students find trusted,
              admin-verified tutors by subject, class level, and mode, while
              giving tutors a structured workspace to manage batches and
              enrollments.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/tutions"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#0b3d2c] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440]"
              >
                <Search className="size-4" />
                Browse Tuitions
              </Link>

              <Link
                href="/sign-up"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#d0d5dd] bg-white px-6 text-sm font-semibold text-[#101828] transition-colors hover:bg-[#f8fafc]"
              >
                Get Started Free
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* How MentorLagbe Works */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0f7a5f]">
              Platform Workflow
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl">
              How MentorLagbe Works
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#667085]">
              A transparent, four-step ecosystem connecting students, tutors, and
              platform moderators.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_2px_12px_rgba(16,24,40,0.03)]"
              >
                <span className="flex size-10 items-center justify-center rounded-full bg-[#0b3d2c] text-sm font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-[#101828]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits for Students & Tutors */}
        <section className="border-y border-[#e5e9f2] bg-white px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0f7a5f]">
                Value For Everyone
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl">
                Built for Students, Parents &amp; Tutors
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Students & Parents */}
              <div className="rounded-2xl border border-[#e5e9f2] bg-[#f8fafc] p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[#dff5eb] text-[#0c5c43]">
                    <GraduationCap className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-[#101828]">
                      For Students &amp; Parents
                    </h3>
                    <p className="text-xs text-[#667085]">
                      Find verified academic guidance with confidence
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {studentBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-[#344054]"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0c5c43]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tutors & Mentors */}
              <div className="rounded-2xl border border-[#194432] bg-[#194432] p-6 text-white sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white/15 text-[#7be0b8]">
                    <Users className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      For Tutors &amp; Mentors
                    </h3>
                    <p className="text-xs text-emerald-100/80">
                      Grow your batches and manage enrollments cleanly
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {tutorBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm text-emerald-50"
                    >
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#7be0b8]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* System Functionality */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0f7a5f]">
              System Functionality
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#101828] sm:text-3xl">
              Core Platform Capabilities
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#667085]">
              Designed end-to-end with security, moderation, and real-time
              visibility at every step.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {systemCapabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-[#e5e9f2] bg-white p-6 shadow-[0_2px_12px_rgba(16,24,40,0.03)]"
                >
                  <span className="flex size-10 items-center justify-center rounded-xl bg-[#dff5eb] text-[#0c5c43]">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#101828]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl rounded-2xl bg-gradient-to-br from-[#0b3d2c] to-[#155843] p-8 text-center text-white shadow-md sm:p-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to Start Your Learning or Teaching Journey?
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-sm text-emerald-100/90">
              Join MentorLagbe today as a student or verified mentor and
              experience structured, transparent tuition matching.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/tutions"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#0b3d2c] transition-colors hover:bg-[#eef7f3]"
              >
                Explore Approved Tuitions
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/40 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Pro Plans
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}