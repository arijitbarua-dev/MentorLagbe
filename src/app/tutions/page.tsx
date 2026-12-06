import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BrowseTuitionsClient } from "@/app/components/BrowseTuitionsClient";

export default function BrowseTutionsPage() {
  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 bg-[#f6f8fb] py-16 text-center text-sm text-[#667085]">
            Loading approved tuitions...
          </main>
        }
      >
        <BrowseTuitionsClient />
      </Suspense>
      <Footer />
    </div>
  );
}
