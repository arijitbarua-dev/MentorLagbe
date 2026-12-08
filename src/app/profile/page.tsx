import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ArrowLeft, UserRound } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ProfileForm } from "@/app/components/ProfileForm";
import { auth } from "@/lib/auth";

// Auth guard reads the session per request — this segment must block.
export const instant = false;

export default async function ProfilePage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) redirect("/sign-in");

  const user = session.user as {
    name?: string;
    email?: string;
    image?: string;
  };

  return (
    <div className="flex min-h-full flex-col bg-[#f8f9ff]">
      <Navbar />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6">
        <Link
          href="/dashboard"
          className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#667085] transition-colors hover:text-[#0b3d2c]"
        >
          <ArrowLeft className="size-4" />
          Back to dashboard
        </Link>

        <div className="mb-6 flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-[#0b3d2c] text-white">
            <UserRound className="size-5" />
          </span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#101828] sm:text-[26px]">
              My Profile
            </h1>
            <p className="mt-0.5 text-sm text-[#667085]">
              Update your name, phone number and profile photo.
            </p>
          </div>
        </div>

        <ProfileForm
          initialUser={{
            name: user.name,
            email: user.email,
            image: user.image,
          }}
        />
      </main>

      <Footer />
    </div>
  );
}