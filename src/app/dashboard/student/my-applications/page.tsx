"use client";

import { useEffect, useMemo, useState } from "react";

import {
  CheckCircle2,
  Clock3,
  FileText,
  XCircle,
} from "lucide-react";

import { ApplicationsTable } from "@/app/components/ApplicationsTable";
import { DashboardStatCard } from "@/app/components/DashboardStatCard";
import {
  mapDbToStudentApplication,
  studentApplications,
  type StudentApplication,
} from "@/app/components/studentData";
import {
  cancelStudentApplication,
  fetchStudentApplications,
} from "@/lib/actions/application";

export default function MyApplications() {
  const [applications, setApplications] = useState<StudentApplication[]>(
    studentApplications
  );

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
  }, []);

  const stats = useMemo(
    () => ({
      total: applications.length,
      accepted: applications.filter((a) => a.status === "accepted").length,
      pending: applications.filter((a) => a.status === "pending").length,
      rejected: applications.filter((a) => a.status === "rejected").length,
      subjects: new Set(applications.map((a) => a.subject)).size,
    }),
    [applications]
  );

  // Cancelling is only allowed while the application is still pending.
  const handleCancel = (id: string) => {
    setApplications((previous) =>
      previous.filter(
        (application) =>
          !(application.id === id && application.status === "pending")
      )
    );
    if (/^[a-f0-9]{24}$/i.test(id)) {
      void cancelStudentApplication(id);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
          My Tuition Applications
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
          Track real-time status of applications submitted to verified academic
          mentors and manage your pending admission requests.
        </p>
      </div>

      {/* Stats Cards */}
      <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Total Applied"
          value={stats.total}
          sub={`Across ${stats.subjects} subject${stats.subjects === 1 ? "" : "s"}`}
          icon={<FileText className="size-5 text-[#2563eb]" />}
          iconClassName="bg-[#e7f0ff]"
        />

        <DashboardStatCard
          label="Accepted"
          value={stats.accepted}
          sub="Ready for classes"
          icon={<CheckCircle2 className="size-5 text-[#0f7a5f]" />}
          iconClassName="bg-[#d9f6eb]"
        />

        <DashboardStatCard
          label="Pending Rev."
          value={stats.pending}
          sub="Awaiting tutor response"
          icon={<Clock3 className="size-5 text-[#d97706]" />}
          iconClassName="bg-[#fff1dd]"
        />

        <DashboardStatCard
          label="Rejected"
          value={stats.rejected}
          sub="Feedback shared"
          icon={<XCircle className="size-5 text-[#e11d48]" />}
          iconClassName="bg-[#ffe4e6]"
        />
      </section>

      {/* Recent Tuition Applications */}
      <section className="mt-8">
        <h2 className="text-lg font-bold tracking-tight text-[#101a30] sm:text-xl">
          Recent Tuition Applications
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Real-time application updates submitted to verified mentors.
        </p>

        <div className="mt-4">
          <ApplicationsTable
            applications={applications}
            showStatus
            onCancel={handleCancel}
          />
        </div>
      </section>
    </div>
  );
}