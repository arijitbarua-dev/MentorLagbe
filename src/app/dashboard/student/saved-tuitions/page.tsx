"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, ExternalLink, MapPin, Monitor, Trash2 } from "lucide-react";

import {
  fetchBookmarkedIds,
  fetchTutions,
  removeBookmark,
} from "@/lib/actions/tuition";
import {
  mapDbTuitionToBatch,
  TUITION_BATCHES,
  type TuitionBatch,
} from "@/lib/tuitions-data";

export default function SavedTuitionsPage() {
  const [savedTuitions, setSavedTuitions] = useState<TuitionBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void (async () => {
      const [bookmarkedIds, dbDocs] = await Promise.all([
        fetchBookmarkedIds(),
        fetchTutions("approved"),
      ]);
      if (!active) return;

      const idSet = new Set(bookmarkedIds);
      const allBatches = [
        ...dbDocs.filter((d) => d.isActive !== false).map(mapDbTuitionToBatch),
        ...TUITION_BATCHES,
      ];
      const matched = allBatches.filter((item) => idSet.has(item.id));
      setSavedTuitions(matched);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  async function handleRemove(id: string) {
    setRemovingId(id);
    const res = await removeBookmark(id);
    if (res.ok) {
      setSavedTuitions((prev) => prev.filter((item) => item.id !== id));
    }
    setRemovingId(null);
  }

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#101a30] sm:text-3xl">
            Saved Tuitions
          </h1>
          <p className="mt-1.5 text-sm text-slate-500">
            Your bookmarked tuition batches for quick review and application.
          </p>
        </div>

        <Link
          href="/tutions"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0b3d2c] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0f5440]"
        >
          Browse Tuitions
        </Link>
      </div>

      {loading ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-48 animate-pulse rounded-xl border border-slate-200 bg-white p-5"
            />
          ))}
        </div>
      ) : savedTuitions.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <Bookmark className="mx-auto size-8 text-slate-400" />
          <p className="mt-3 text-sm font-semibold text-slate-700">
            No saved tuitions yet
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Bookmark any tuition from the details page to save it here.
          </p>
          <Link
            href="/tutions"
            className="mt-4 inline-flex h-9 items-center rounded-lg bg-[#0b3d2c] px-4 text-xs font-semibold text-white hover:bg-[#0f5440]"
          >
            Explore Tuitions
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {savedTuitions.map((item) => {
            const ModeIcon = item.mode === "In-Person" ? MapPin : Monitor;
            return (
              <article
                key={item.id}
                className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#d9f6eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#075b43]">
                    {item.subject}
                  </span>
                  <span className="text-xs font-bold text-[#101a30]">
                    &#2547; {item.fee.toLocaleString()}/mo
                  </span>
                </div>

                <h2 className="mt-3 line-clamp-2 text-base font-bold text-[#101a30]">
                  {item.title}
                </h2>

                <p className="mt-1.5 text-xs text-slate-500">
                  Mentor: <span className="font-semibold text-slate-700">{item.tutor.name}</span>
                </p>

                <p className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <ModeIcon className="size-3.5 shrink-0" />
                  {item.modeDetail}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-4">
                  <Link
                    href={`/tutions/${item.id}`}
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0b3d2c] px-3 text-xs font-semibold text-white hover:bg-[#0f5440]"
                  >
                    View Details
                    <ExternalLink className="size-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleRemove(item.id)}
                    disabled={removingId === item.id}
                    aria-label="Remove bookmark"
                    className="inline-flex h-9 items-center justify-center rounded-lg border border-slate-200 px-3 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

