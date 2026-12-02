"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  tutorApplicants,
  tutorProfile,
  tutorTuitions,
  type ApplicantStatus,
  type TuitionPost,
} from "./tutorData";

type TutorStoreValue = {
  plan: (typeof tutorProfile)["plan"];
  tuitions: TuitionPost[];
  applicants: typeof tutorApplicants;
  addTuition: (tuition: Omit<TuitionPost, "id">) => void;
  updateTuition: (id: string, patch: Partial<TuitionPost>) => void;
  deleteTuition: (id: string) => void;
  toggleTuition: (id: string) => void;
  setApplicantStatus: (id: string, status: ApplicantStatus) => void;
};

const TutorStoreContext = createContext<TutorStoreValue | null>(null);

/**
 * Shared dashboard state for the tutor routes
 * (Overview / Post a Tuition / My Tuitions / Manage Applicants).
 */
export function TutorProvider({ children }: { children: ReactNode }) {
  const [tuitions, setTuitions] = useState<TuitionPost[]>(tutorTuitions);
  const [applicants, setApplicants] = useState(tutorApplicants);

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
      plan: tutorProfile.plan,
      tuitions,
      applicants,
      addTuition,
      updateTuition,
      deleteTuition,
      toggleTuition,
      setApplicantStatus,
    }),
    [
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