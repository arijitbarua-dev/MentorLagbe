"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  Crown,
  FileText,
  GraduationCap,
  Mail,
  Pencil,
  School,
  Search,
} from "lucide-react";

import { ApplicationsTable } from "@/app/components/ApplicationsTable";
import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import {
  mapDbToStudentApplication,
  studentApplications,
  type StudentApplication,
} from "@/app/components/studentData";
import { fetchStudentApplications } from "@/lib/actions/application";
import { authClient } from "@/lib/auth-client";

export default function StudentDashboard() {
  const { data: session } = authClient.useSession();
  const user = session?.user as
    | {
        name?: string;
        email?: string;
        image?: string;
        plan?: string;
        academicLevel?: string;
        school?: string;
      }
    | undefined;

  const displayName = user?.name || "Student";
  const initials =
    displayName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "S";
  const planName = user?.plan === "pro" ? "Pro" : "Free";
  const planBadge = planName.toUpperCase();

  const [applications, setApplications] =
    useState<StudentApplication[]>(studentApplications);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const docs = await fetchStudentApplications();
      if (!active) return;
      setApplications(docs.map(mapDbToStudentApplication));
    };
    void load();

    const onVisible = () => {
      if (document.visibilityState === "visible") void load();
    };
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [user?.email]);

  const totalApplied = applications.length;
  const accepted = applications.filter(
    (application) => application.status === "accepted"
  ).length;
  const pending = applications.filter(
    (application) => application.status === "pending"
  ).length;

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Profile Hero Card */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0b3d2c] to-[#155843] p-5 shadow-[0_8px_24px_rgba(11,61,44,0.18)] sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          {/* Identity */}
          <div className="flex min-w-0 items-start gap-4">
            <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white text-xl font-bold text-[#0b3d2c]">
              {user?.image ? (
                <img
                  src={user.image}
                  alt={displayName}
                  className="size-full object-cover"
                />
              ) : (
                initials
              )}
            </span>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-white sm:text-2xl">
                  {displayName}
                </h1>

                <span className="rounded-md bg-[#d9f6eb] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#075b43]">
                  {planBadge}
                </span>

                <BadgeCheck className="size-5 text-[#7be0b8]" />
              </div>

              {user?.academicLevel && (
                <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[#b5e6d0]">
                  <GraduationCap className="size-3.5 shrink-0" />
                  {user.academicLevel}
                </p>
              )}

              {user?.school && (
                <p className="mt-1 flex items-center gap-1.5 text-[13px] text-[#b5e6d0]">
                  <School className="size-3.5 shrink-0" />
                  {user.school}
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#cde9dd]">
                {user?.email && (
                  <span className="flex items-center gap-1.5 break-all">
                    <Mail className="size-3.5 shrink-0" />
                    {user.email}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <Link
              href="/tutions"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-[#0b3d2c] transition-colors hover:bg-[#eef7f3]"
            >
              <Search className="size-4" />
              Find Tutor
            </Link>

            <Link
              href="/profile"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/40 px-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Pencil className="size-4" />
              Edit Profile
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Total Applied"
          value={totalApplied}
          sub="Live applications"
          icon={<FileText className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />

        <DashboardStatCard
          label="Accepted Applications"
          value={accepted}
          sub="Ready for classes"
          icon={<CheckCircle2 className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Pending Applications"
          value={pending}
          sub="Awaiting tutor response"
          icon={<Clock3 className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          label="Plan Allowance"
          value={planName}
          badge={
            <span className="rounded-full bg-[#d9f6eb] px-2 py-0.5 text-[10px] font-bold text-[#075b43]">
              {planName} Plan
            </span>
          }
          icon={<Crown className="size-5 text-[#7c3aed]" />}
          iconClassName="bg-[#efe7ff]"
        />
      </section>

      {/* My Tuition Applications */}
      <section className="mt-8">
        <h2 className="text-xl font-bold tracking-tight text-[#101a30] sm:text-2xl">
          My Tuition Applications
        </h2>
        <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-500">
          Track real-time status of applications submitted to verified
          academic mentors and manage your pending admission requests.
        </p>

        <div className="mt-4">
          <ApplicationsTable applications={applications} showStatus />
        </div>
      </section>
    </div>
  );
}