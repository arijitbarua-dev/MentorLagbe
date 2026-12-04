"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { authClient } from "@/lib/auth-client";
import { fetchTutions, type DbTuition } from "@/lib/actions/tuition";
import {
  tutorApplicants,
  tutorTuitions,
  type ApplicantStatus,
  type TuitionMode,
  type TuitionPost,
  type TutorApplicant,
  type TutorPlan,
} from "./tutorData";

type TutorStoreValue = {
  plan: TutorPlan;
  tuitions: TuitionPost[];
  applicants: TutorApplicant[];
  addTuition: (tuition: Omit<TuitionPost, "id">) => void;
  updateTuition: (id: string, patch: Partial<TuitionPost>) => void;
  deleteTuition: (id: string) => void;
  toggleTuition: (id: string) => void;
  setApplicantStatus: (id: string, status: ApplicantStatus) => void;
};

const TutorStoreContext = createContext<TutorStoreValue | null>(null);

function mapDbToTutorPost(doc: DbTuition): TuitionPost {
  const modeNormalized = doc.mode.toLowerCase();
  const mode: TuitionMode =
    modeNormalized === "online"
      ? "online"
      : modeNormalized === "hybrid"
        ? "hybrid"
        : "in-person";
  const createdMs = Date.parse(doc.createdAt) || Date.now();
  const createdAt = new Date(createdMs).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  return {
    id: doc.id,
    title: doc.title,
    subject: doc.subject,
    classLevel: doc.classLevel,
    mode,
    location: doc.location,
    timing: doc.timing ?? "",
    daysPerWeek: Number(doc.daysPerWeek) || 3,
    fee: Number(doc.monthlyFee) || 0,
    feeType: doc.feeType === "negotiable" ? "negotiable" : "fixed",
    description: doc.description,
    bannerUrl: doc.bannerImage || undefined,
    approvalStatus: doc.approvalStatus,
    active: doc.isActive ?? true,
    createdAt,
  };
}

/**
 * Shared dashboard state for the tutor routes
 * (Overview / Post a Tuition / My Tuitions / Manage Applicants).
 */
export function TutorProvider({ children }: { children: ReactNode }) {
  const { data: session } = authClient.useSession();
  const sessionUser = session?.user as
    | { email?: string; plan?: string }
    | undefined;

  const plan: TutorPlan = sessionUser?.plan === "pro" ? "pro" : "free";
  const [tuitions, setTuitions] = useState<TuitionPost[]>(tutorTuitions);
  const [applicants, setApplicants] =
    useState<TutorApplicant[]>(tutorApplicants);

  useEffect(() => {
    let active = true;
    const email = sessionUser?.email?.toLowerCase();
    if (!email) return;

    const load = async () => {
      const docs = await fetchTutions();
      if (!active) return;
      const mine = docs
        .filter((d) => d.tutorEmail?.toLowerCase() === email)
        .map(mapDbToTutorPost);
      setTuitions(mine);
    };

    void load();

    // Re-fetch on tab focus so admin decisions (approved / rejected) show up
    // as soon as the tutor returns to this tab.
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
  }, [sessionUser?.email]);

  const addTuition = useCallback((tuition: Omit<TuitionPost, "id">) => {
    setTuitions((previous) => [
      { ...tuition, id: `t-${Date.now()}` },
      ...previous,
    ]);
  }, []);

  const updateTuition = useCallback(
    (id: string, patch: Partial<TuitionPost>) => {
      setTuitions((previous) =>
        previous.map((tuition) =>
          tuition.id === id ? { ...tuition, ...patch } : tuition
        )
      );
    },
    []
  );

  const deleteTuition = useCallback((id: string) => {
    setTuitions((previous) =>
      previous.filter((tuition) => tuition.id !== id)
    );
  }, []);

  const toggleTuition = useCallback((id: string) => {
    setTuitions((previous) =>
      previous.map((tuition) =>
        tuition.id === id ? { ...tuition, active: !tuition.active } : tuition
      )
    );
  }, []);

  const setApplicantStatus = useCallback(
    (id: string, status: ApplicantStatus) => {
      setApplicants((previous) =>
        previous.map((applicant) =>
          applicant.id === id ? { ...applicant, status } : applicant
        )
      );
    },
    []
  );

  const value = useMemo<TutorStoreValue>(
    () => ({
      plan,
      tuitions,
      applicants,
      addTuition,
      updateTuition,
      deleteTuition,
      toggleTuition,
      setApplicantStatus,
    }),
    [
      plan,
      tuitions,
      applicants,
      addTuition,
      updateTuition,
      deleteTuition,
      toggleTuition,
      setApplicantStatus,
    ]
  );

  return (
    <TutorStoreContext.Provider value={value}>
      {children}
    </TutorStoreContext.Provider>
  );
}

export function useTutorStore(): TutorStoreValue {
  const store = useContext(TutorStoreContext);

  if (!store) {
    throw new Error("useTutorStore must be used within a TutorProvider");
  }

  return store;
}
