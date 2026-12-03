import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BrowseTuitionsClient } from "@/app/components/BrowseTuitionsClient";

export default function BrowseTutionsPage() {
  return (
    <div className="flex min-h-full flex-col">
      <Navbar />
      <BrowseTuitionsClient />
      <Footer />
    </div>
  );
}