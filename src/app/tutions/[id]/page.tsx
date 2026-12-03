import { notFound } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { TuitionDetailClient } from "@/app/components/TuitionDetailClient";
import { getTuitionById } from "@/lib/tuitions-data";

export default async function TutionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tuition = getTuitionById(id);

  if (!tuition) {
    notFound();
  }

  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <TuitionDetailClient tuition={tuition} />
      <Footer />
    </div>
  );
}