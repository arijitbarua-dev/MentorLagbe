"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { CircleAlert, Infinity as InfinityIcon, Zap } from "lucide-react";

import {
  AdminVerificationNotice,
  TuitionForm,
  type TuitionFormValues,
} from "@/app/components/TuitionForm";
import { useTutorStore } from "@/app/components/TutorStore";
import {
  FREE_PLAN_POST_LIMIT,
  type ApprovalStatus,
  type TuitionMode,
} from "@/app/components/tutorData";
import { createTuitionPost } from "@/lib/actions/tuition";

export default function PostTuitionPage() {
  const router = useRouter();
  const { plan, tuitions, addTuition } = useTutorStore();
  const [planError, setPlanError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isFree = plan === "free";
  const remaining = isFree
    ? Math.max(0, FREE_PLAN_POST_LIMIT - tuitions.length)
    : Number.POSITIVE_INFINITY;
  const blocked = remaining <= 0;

  const handleSubmit = async (values: TuitionFormValues) => {
    // Free Plan tutors can create up to 2 tuition posts; Pro is unlimited.
    if (blocked) {
      setPlanError(
        `Free plan limit reached — you've used ${tuitions.length} of ${FREE_PLAN_POST_LIMIT} tuition posts. Upgrade to Pro for unlimited posts.`
      );
      return;
    }

    setPlanError(null);

    const result = await createTuitionPost({
      title: values.title.trim(),
      subject: values.subject,
      classLevel: values.classLevel,
      mode: values.mode,
      location: values.location.trim(),
      timing: values.timing,
      daysPerWeek: Number(values.daysPerWeek),
      monthlyFee: Number(values.fee),
      feeType: values.feeType,
      bannerImage: values.bannerUrl || undefined,
      description: values.description.trim(),
    });

    if (!result.ok) {
      setPlanError(result.message ?? "Failed to submit tuition post.");
      return;
    }

    addTuition({
      title: values.title.trim(),
      subject: values.subject,
      classLevel: values.classLevel,
      mode: values.mode as TuitionMode,
      location: values.location.trim(),
      timing: values.timing,
      daysPerWeek: Number(values.daysPerWeek),
      fee: Number(values.fee),
      feeType: values.feeType,
      description: values.description.trim(),
      bannerUrl: values.bannerUrl || undefined,
      // New posts are always saved as pending until admin approval.
      approvalStatus: "pending" as ApprovalStatus,
      active: true,
      createdAt: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    });

    router.push("/dashboard/tutor/my-tuitions");
  };

  return (
    <div className="mx-auto w-full max-w-[880px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
          Create New Tuition Post
        </h1>
        <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-500">
          Post your tuition to mentor&apos;s listing. Submissions are reviewed by
          admin moderation within 24 hours.
        </p>
      </div>

      {/* Plan quota banner */}
      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3">
        <span className="flex size-8 items-center justify-center rounded-md bg-[#efe7ff]">
          <Zap className="size-4 text-[#7c3aed]" />
        </span>

        <p className="min-w-0 flex-1 text-[13px] font-medium text-[#26334a]">
          {!mounted ? (
            <>Loading plan quota...</>
          ) : isFree ? (
            <>
              Free Plan — you can create{" "}
              <span className="font-bold">
                {Math.min(remaining, FREE_PLAN_POST_LIMIT)} more
              </span>{" "}
              of {FREE_PLAN_POST_LIMIT} tuition posts.
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <InfinityIcon className="size-4 text-[#7c3aed]" />
              Pro Plan — unlimited tuition posts.
            </span>
          )}
        </p>

        <span className="rounded-full bg-[#d9f6eb] px-2.5 py-0.5 text-[10px] font-bold text-[#075b43]">
          {plan.toUpperCase()} PLAN
        </span>
      </div>

      <div className="mt-5">
        <TuitionForm
          submitLabel="Submit for Approval"
          onSubmit={handleSubmit}
          onCancel={() => router.push("/dashboard/tutor/my-tuitions")}
          notice={<AdminVerificationNotice />}
          footerNote={
            planError ? (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
                <CircleAlert className="size-4 shrink-0" />
                {planError}
              </span>
            ) : null
          }
        />
      </div>
    </div>
  );
}