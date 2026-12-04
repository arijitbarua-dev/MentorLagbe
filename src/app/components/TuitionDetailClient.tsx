"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Sigma,
  Star,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import {
  fetchStudentApplications,
  submitTuitionApplication,
} from "@/lib/actions/application";
import type { TuitionBatch } from "@/lib/tuitions-data";

type TuitionDetailClientProps = {
  tuition: TuitionBatch;
};

export function TuitionDetailClient({ tuition }: TuitionDetailClientProps) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const sessionUser = session?.user as
    | { email?: string; role?: string; accountType?: string }
    | undefined;
  const userRole =
    sessionUser?.accountType === "admin"
      ? "admin"
      : sessionUser?.role || sessionUser?.accountType;
  const isLoggedIn = Boolean(sessionUser?.email);
  const isNonStudent = isLoggedIn && userRole !== "student";

  const [applied, setApplied] = useState(false);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [phone, setPhone] = useState("");
  const [preferredSchedule, setPreferredSchedule] = useState(tuition.schedule);
  const [studentNote, setStudentNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [applyError, setApplyError] = useState<string | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    let active = true;
    if (!isLoggedIn || userRole !== "student") return;

    void (async () => {
      const apps = await fetchStudentApplications();
      if (!active) return;
      if (apps.some((app) => app.tuitionId === tuition.id)) {
        setApplied(true);
      }
    })();

    return () => {
      active = false;
    };
  }, [isLoggedIn, userRole, tuition.id]);

  function handleApplyClick() {
    if (!isLoggedIn) {
      router.push("/sign-in");
      return;
    }
    if (isNonStudent || applied) return;
    setApplyError(null);
    setShowApplyForm((prev) => !prev);
  }

  async function handleApplicationSubmit(e: FormEvent) {
    e.preventDefault();
    setApplyError(null);

    if (!phone.trim()) {
      setApplyError("Please enter your contact phone number.");
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitTuitionApplication({
        tuitionId: tuition.id,
        tuitionTitle: tuition.title,
        subject: tuition.subject,
        classLevel: tuition.classLevel,
        monthlyFee: tuition.fee,
        tutorName: tuition.tutor.name,
        tutorEmail: tuition.tutor.email ?? "",
        studentPhone: phone.trim(),
        preferredSchedule: preferredSchedule.trim() || tuition.schedule,
        studentNote: studentNote.trim(),
      });

      if (!result.ok) {
        setApplyError(result.message ?? "Could not submit application.");
        return;
      }

      setApplied(true);
      setShowApplyForm(false);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex-1 bg-[#f6f8fb] pb-16 pt-6 sm:pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/tutions"
          className="mb-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#475467] transition-colors hover:text-[#0f3d2e] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Browse Tuitions
        </Link>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[1fr_360px] lg:items-start">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Banner Image */}
            <div className="relative overflow-hidden rounded-2xl border border-[#e5e9f2] bg-white shadow-[0_4px_20px_rgba(16,24,40,0.04)]">
              <img
                src={tuition.image}
                alt={tuition.title}
                className="h-[220px] w-full object-cover sm:h-[320px]"
              />

              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#fff1e6] px-3 py-1 text-xs font-semibold text-[#b54708] shadow-sm">
                <Flame className="h-3.5 w-3.5 fill-[#f79009] text-[#f79009]" />
                Open for enrollment
              </span>
            </div>

            {/* Category, Batch Code & Title */}
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-md bg-[#eef2ff] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#3538cd]">
                  {tuition.category}
                </span>

                <span className="text-xs font-medium text-[#667085]">
                  • Batch Code: {tuition.batchCode}
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#101828] sm:text-3xl">
                {tuition.title}
              </h1>
            </div>

            {/* 4 Key Info Cards */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <InfoTile
                icon={<Sigma className="h-4 w-4 text-[#0c5c43]" />}
                label="Subject"
                value={tuition.subject}
              />

              <InfoTile
                icon={<GraduationCap className="h-4 w-4 text-[#0c5c43]" />}
                label="Class Level"
                value={tuition.classLevel}
              />

              <InfoTile
                icon={<CalendarDays className="h-4 w-4 text-[#0c5c43]" />}
                label="Schedule"
                value={tuition.schedule}
              />

              <InfoTile
                icon={<MapPin className="h-4 w-4 text-[#0c5c43]" />}
                label="Location / Mode"
                value={tuition.modeDetail}
              />
            </div>

            {/* Tutor Profile & Stats Card */}
            <section className="rounded-2xl border border-[#e5e9f2] bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.03)] sm:p-6">
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0f3d2e] text-sm font-bold text-white">
                  {tuition.tutor.initials}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-bold text-[#101828] sm:text-lg">
                      {tuition.tutor.name}
                    </h2>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#dff5eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#0c5c43]">
                      <CheckCircle2 className="h-3 w-3" />
                      Verified Mentor
                    </span>
                  </div>

                  <p className="mt-0.5 text-xs text-[#667085] sm:text-sm">
                    {tuition.tutor.qualification}
                  </p>
                </div>
              </div>

              {/* Stats Strip */}
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl bg-[#f4f6fa] p-4 sm:grid-cols-3">
                <div>
                  <p className="flex items-center gap-1 text-sm font-bold text-[#101828]">
                    <Star className="h-4 w-4 fill-[#f59e0b] text-[#f59e0b]" />
                    {tuition.tutor.rating.toFixed(1)}
                    <span className="text-xs font-normal text-[#667085]">
                      ({tuition.tutor.reviewsCount} reviews)
                    </span>
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                    Student Rating
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#101828]">
                    {tuition.tutor.studentsMentored}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                    Mentored
                  </p>
                </div>

                <div>
                  <p className="text-sm font-bold text-[#101828]">
                    {tuition.tutor.responseRate}
                  </p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                    Response Rate
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="mt-4 text-sm leading-relaxed text-[#475467]">
                {tuition.tutor.bio}
              </p>
            </section>

            {/* Syllabus Highlights */}
            <section className="rounded-2xl border border-[#e5e9f2] bg-white p-5 shadow-[0_2px_12px_rgba(16,24,40,0.03)] sm:p-6">
              <h2 className="text-base font-bold text-[#101828] sm:text-lg">
                Syllabus &amp; Course Coverage
              </h2>
              <p className="mt-1 text-sm text-[#667085]">
                {tuition.syllabusSummary}
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {tuition.syllabusTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 rounded-xl border border-[#eef2f6] bg-[#f8fafc] p-3 text-xs font-medium text-[#344054] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0c5c43]" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sticky Pricing & Enrollment Sidebar */}
          <aside className="rounded-2xl border border-[#e5e9f2] bg-white p-5 shadow-[0_4px_24px_rgba(16,24,40,0.05)] sm:p-6 lg:sticky lg:top-6">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#667085]">
                Monthly Tuition Fee
              </span>

              <span className="rounded-full bg-[#dff5eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#0c5c43]">
                {tuition.feeType}
              </span>
            </div>

            <p className="mt-2 text-3xl font-bold tracking-tight text-[#101828]">
              &#2547; {tuition.fee.toLocaleString()}
              <span className="ml-1.5 text-sm font-medium text-[#667085]">
                / month
              </span>
            </p>

            {/* Key Metadata Rows */}
            <dl className="mt-5 space-y-3 border-b border-[#eef2f6] pb-5 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-[#667085]">
                  <Calendar className="h-4 w-4" />
                  Start Date
                </dt>
                <dd className="font-semibold text-[#101828]">
                  {tuition.startDate}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-[#667085]">
                  <Clock className="h-4 w-4" />
                  Class Duration
                </dt>
                <dd className="font-semibold text-[#101828]">
                  {tuition.classDuration}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="flex items-center gap-2 text-[#667085]">
                  <BookOpen className="h-4 w-4" />
                  Study Materials
                </dt>
                <dd className="text-right font-semibold text-[#101828]">
                  {tuition.studyMaterials}
                </dd>
              </div>
            </dl>

            {/* Primary & Secondary Actions */}
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={handleApplyClick}
                disabled={applied || isNonStudent}
                className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${
                  applied
                    ? "bg-[#0c5c43] text-white"
                    : isNonStudent
                      ? "bg-slate-200 text-slate-500"
                      : "bg-[#0f3d2e] text-white hover:bg-[#0b2f23]"
                }`}
              >
                {applied ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Application Submitted
                  </>
                ) : (
                  <>
                    Apply Now
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>

              {isNonStudent && (
                <p className="rounded-lg bg-amber-50 px-3 py-2 text-center text-xs font-medium text-amber-800">
                  Only students can apply for tuitions.
                </p>
              )}

              {showApplyForm && !applied && !isNonStudent && (
                <form
                  onSubmit={handleApplicationSubmit}
                  className="space-y-3 rounded-xl border border-[#e5e9f2] bg-[#f8fafc] p-3.5"
                >
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#344054]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 17XX-XXXXXX"
                      className="h-9 w-full rounded-lg border border-[#d0d5dd] bg-white px-2.5 text-xs text-[#101828] outline-none focus:border-[#0f3d2e]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#344054]">
                      Preferred Schedule
                    </label>
                    <input
                      type="text"
                      value={preferredSchedule}
                      onChange={(e) => setPreferredSchedule(e.target.value)}
                      placeholder="e.g. Sun, Tue, Thu • 06:00 PM"
                      className="h-9 w-full rounded-lg border border-[#d0d5dd] bg-white px-2.5 text-xs text-[#101828] outline-none focus:border-[#0f3d2e]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#344054]">
                      Learning Note (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={studentNote}
                      onChange={(e) => setStudentNote(e.target.value)}
                      placeholder="Briefly share your academic goals..."
                      className="w-full rounded-lg border border-[#d0d5dd] bg-white p-2 text-xs text-[#101828] outline-none focus:border-[#0f3d2e]"
                    />
                  </div>

                  {applyError && (
                    <p className="text-xs font-medium text-red-600">
                      {applyError}
                    </p>
                  )}

                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setShowApplyForm(false)}
                      className="inline-flex h-9 flex-1 items-center justify-center rounded-lg border border-[#d0d5dd] bg-white text-xs font-semibold text-[#344054] hover:bg-slate-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-[#0f3d2e] text-xs font-semibold text-white hover:bg-[#0b2f23] disabled:opacity-60"
                    >
                      {submitting ? "Submitting..." : "Confirm Apply"}
                    </button>
                  </div>
                </form>
              )}

              <button
                type="button"
                onClick={() => setBookmarked((prev) => !prev)}
                className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors ${
                  bookmarked
                    ? "border-[#0f3d2e] bg-[#eef7f3] text-[#0f3d2e]"
                    : "border-[#d0d5dd] bg-white text-[#101828] hover:bg-[#f8fafc]"
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${bookmarked ? "fill-[#0f3d2e]" : ""}`}
                />
                {bookmarked ? "Bookmarked" : "Bookmark Tuition"}
              </button>
            </div>

            {/* Trust Footer */}
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-[#667085]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0c5c43]" />
              Verified by MentorLagbe Admin • No hidden platform fees
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

function InfoTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-[#e5e9f2] bg-white p-4 shadow-[0_2px_10px_rgba(16,24,40,0.02)]">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#dff5eb]">
        {icon}
      </span>

      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-semibold text-[#101828]">{value}</p>
      </div>
    </div>
  );
}