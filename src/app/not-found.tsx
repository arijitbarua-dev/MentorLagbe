import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f6f8fc] px-4 py-16 text-center dark:bg-slate-950">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#dff5eb] text-[#0b3d2c]">
          <SearchX className="size-7" />
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#0f7a5f]">
          404 • Page Not Found
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#101828] dark:text-white">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          The page or tuition listing you are looking for may have been moved or
          removed.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#0b3d2c] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440]"
        >
          <ArrowLeft className="size-4" />
          Back to Home
        </Link>
      </div>
    </main>
  );
}

