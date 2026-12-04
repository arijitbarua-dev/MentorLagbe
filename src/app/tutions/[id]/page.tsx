import { Suspense } from "react";
import { notFound } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TuitionDetailClient } from "@/app/components/TuitionDetailClient";
import { fetchTutionById } from "@/lib/actions/tuition";
import { getTuitionById, mapDbTuitionToBatch } from "@/lib/tuitions-data";

// Tuition ids are only known at request time (and `Navbar` reads the current
// path), so this detail route has no static shell to prerender. Opting out lets
// the route block and render on demand instead of failing `next build`.
export const instant = false;

async function DynamicTuitionDetail({ id }: { id: string }) {
  const doc = await fetchTutionById(id);
  if (!doc || doc.approvalStatus !== "approved") {
    notFound();
  }
  return <TuitionDetailClient tuition={mapDbTuitionToBatch(doc)} />;
}

export default async function TutionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const staticTuition = getTuitionById(id);

  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      {staticTuition ? (
        <TuitionDetailClient tuition={staticTuition} />
      ) : (
        <Suspense
          fallback={
            <main className="flex-1 bg-[#f6f8fb] py-16 text-center text-sm text-[#667085]">
              Loading tuition details...
            </main>
          }
        >
          <DynamicTuitionDetail id={id} />
        </Suspense>
      )}
      <Footer />
    </div>
  );
}