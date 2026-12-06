"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  mapDbTuitionToBatch,
  TUITION_BATCHES,
  type TuitionBatch,
} from "@/lib/tuitions-data";
import { fetchTutions } from "@/lib/actions/tuition";
import { TuitionCard } from "@/app/components/TuitionCard";

const PAGE_SIZE = 6;

const SUBJECT_OPTIONS = [
  "All Subjects",
  "Higher Mathematics & Mechanics",
  "Biology (Genetics & Physiology)",
  "Higher Math & Physics",
  "IELTS & Spoken English",
  "Mathematics & Mechanics",
  "General Science, Higher Math & Physics",
];

const LEVEL_OPTIONS = [
  "All Levels",
  "Class 12 / Engineering Admission",
  "HSC / Medical Admission",
  "HSC (Class 11-12)",
  "IELTS / All Levels",
  "O/A Level",
  "SSC (Class 9-10)",
];

const MODE_OPTIONS = ["All Modes", "Hybrid", "Online Live", "In-Person"];

const LOCATION_OPTIONS = [
  "All Locations",
  "Dhanmondi",
  "Lalmatia",
  "Mirpur 10",
  "Online",
];

type SortOption =
  | "highest-rated"
  | "fee-low"
  | "fee-high";

export function BrowseTuitionsClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialQ = searchParams.get("q") ?? "";
  const initialSubject = searchParams.get("subject") ?? "All Subjects";
  const initialLevel = searchParams.get("level") ?? "All Levels";
  const initialMode = searchParams.get("mode") ?? "All Modes";
  const initialLocation = searchParams.get("location") ?? "All Locations";
  const initialSort = (searchParams.get("sort") as SortOption) || "highest-rated";
  const initialPage = Math.max(1, Number(searchParams.get("page") || "1") || 1);

  const [searchInput, setSearchInput] = useState(initialQ);
  const [query, setQuery] = useState(initialQ);
  const [subject, setSubject] = useState(initialSubject);
  const [level, setLevel] = useState(initialLevel);
  const [mode, setMode] = useState(initialMode);
  const [location, setLocation] = useState(initialLocation);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [page, setPage] = useState(initialPage);
  const [approvedDbBatches, setApprovedDbBatches] = useState<TuitionBatch[]>([]);

  const syncUrl = useCallback(
    (next: {
      q?: string;
      subject?: string;
      level?: string;
      mode?: string;
      location?: string;
      sort?: SortOption;
      page?: number;
    }) => {
      const params = new URLSearchParams();
      const qVal = (next.q ?? query).trim();
      const subVal = next.subject ?? subject;
      const lvlVal = next.level ?? level;
      const modeVal = next.mode ?? mode;
      const locVal = next.location ?? location;
      const sortVal = next.sort ?? sortBy;
      const pageVal = next.page ?? page;

      if (qVal) params.set("q", qVal);
      if (subVal !== "All Subjects") params.set("subject", subVal);
      if (lvlVal !== "All Levels") params.set("level", lvlVal);
      if (modeVal !== "All Modes") params.set("mode", modeVal);
      if (locVal !== "All Locations") params.set("location", locVal);
      if (sortVal !== "highest-rated") params.set("sort", sortVal);
      if (pageVal > 1) params.set("page", String(pageVal));

      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [query, subject, level, mode, location, sortBy, page, pathname, router]
  );

  useEffect(() => {
    let active = true;
    void (async () => {
      const docs = await fetchTutions("approved");
      if (!active || docs.length === 0) return;
      const activeOnly = docs.filter((d) => d.isActive !== false);
      setApprovedDbBatches(activeOnly.map(mapDbTuitionToBatch));
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    syncUrl({});
  }, [syncUrl]);

  const allBatches = useMemo(
    () => [...approvedDbBatches, ...TUITION_BATCHES],
    [approvedDbBatches]
  );

  const filteredBatches = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = allBatches.filter((batch) => {
      if (q) {
        const haystack = [
          batch.title,
          batch.subject,
          batch.category,
          batch.tutor.name,
          batch.syllabusSummary,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (subject !== "All Subjects" && batch.subject !== subject) return false;
      if (level !== "All Levels" && batch.classLevel !== level) return false;
      if (mode !== "All Modes" && batch.mode !== mode) return false;
      if (location !== "All Locations" && batch.location !== location)
        return false;

      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "fee-low") return a.fee - b.fee;
      if (sortBy === "fee-high") return b.fee - a.fee;
      return b.tutor.rating - a.tutor.rating;
    });
  }, [allBatches, query, subject, level, mode, location, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredBatches.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const paginatedBatches = filteredBatches.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  const activeChips: Array<{ key: string; label: string; onClear: () => void }> =
    [];
  if (query.trim()) {
    activeChips.push({
      key: "query",
      label: `Search: ${query.trim()}`,
      onClear: () => {
        setQuery("");
        setSearchInput("");
        setPage(1);
      },
    });
  }
  if (subject !== "All Subjects") {
    activeChips.push({
      key: "subject",
      label: `Subject: ${subject}`,
      onClear: () => {
        setSubject("All Subjects");
        setPage(1);
      },
    });
  }
  if (level !== "All Levels") {
    activeChips.push({
      key: "level",
      label: `Level: ${level}`,
      onClear: () => {
        setLevel("All Levels");
        setPage(1);
      },
    });
  }
  if (mode !== "All Modes") {
    activeChips.push({
      key: "mode",
      label: `Mode: ${mode}`,
      onClear: () => {
        setMode("All Modes");
        setPage(1);
      },
    });
  }
  if (location !== "All Locations") {
    activeChips.push({
      key: "location",
      label: `Location: ${location}`,
      onClear: () => {
        setLocation("All Locations");
        setPage(1);
      },
    });
  }

  function handleClearAll() {
    setSearchInput("");
    setQuery("");
    setSubject("All Subjects");
    setLevel("All Levels");
    setMode("All Modes");
    setLocation("All Locations");
    setSortBy("highest-rated");
    setPage(1);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setQuery(searchInput);
    setPage(1);
  }

  const showingFrom = filteredBatches.length === 0 ? 0 : startIndex + 1;
  const showingTo = Math.min(startIndex + PAGE_SIZE, filteredBatches.length);

  return (
    <main className="flex-1 bg-[#f6f8fb] pb-14 pt-8 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <header className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dff5eb] px-3 py-1 text-xs font-semibold text-[#0c5c43]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Quality • Admin Approved System
          </span>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#101828] sm:text-4xl">
            Explore Approved Tuitions &amp; Mentorship Batches
          </h1>

          <p className="mt-2.5 text-sm leading-relaxed text-[#526077] sm:text-base">
            Connect with verified mentors from BUET, DMC, DU and premier
            institutions across Bangladesh. All tuition batches below have
            undergone thorough syllabus and identity verification.
          </p>
        </header>

        {/* Search & Filter Card */}
        <section className="mt-7 rounded-2xl border border-[#e5e9f2] bg-white p-4 shadow-[0_4px_20px_rgba(16,24,40,0.04)] sm:p-5">
          {/* Search Row */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#98a2b3]" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by tuition title, subject, topic, or tutor name..."
                className="h-11 w-full rounded-xl border border-[#e5e9f2] bg-[#f8fafc] pl-10 pr-9 text-sm text-[#101828] outline-none transition-colors placeholder:text-[#98a2b3] focus:border-[#0f3d2e] focus:bg-white"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setQuery("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#98a2b3] hover:text-[#101828]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0f3d2e] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0b2f23]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Find Tuitions
            </button>
          </form>

          {/* 5 Filter Dropdowns */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <FilterSelect
              label="Subject"
              value={subject}
              options={SUBJECT_OPTIONS}
              onChange={(val) => {
                setSubject(val);
                setPage(1);
              }}
            />

            <FilterSelect
              label="Class Level"
              value={level}
              options={LEVEL_OPTIONS}
              onChange={(val) => {
                setLevel(val);
                setPage(1);
              }}
            />

            <FilterSelect
              label="Delivery Mode"
              value={mode}
              options={MODE_OPTIONS}
              onChange={(val) => {
                setMode(val);
                setPage(1);
              }}
            />

            <FilterSelect
              label="Location"
              value={location}
              options={LOCATION_OPTIONS}
              onChange={(val) => {
                setLocation(val);
                setPage(1);
              }}
            />

            <div>
              <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#667085]">
                Sort Listings
              </label>
              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  setPage(1);
                }}
                className="h-10 w-full rounded-lg border border-[#e5e9f2] bg-[#f8fafc] px-3 text-xs font-medium text-[#101828] outline-none transition-colors focus:border-[#0f3d2e] focus:bg-white sm:text-sm"
              >
                <option value="highest-rated">Highest Rated</option>
                <option value="fee-low">Fee: Low to High</option>
                <option value="fee-high">Fee: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filters & Result Summary */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#eef2f6] pt-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-medium text-[#667085]">Active Filters:</span>

              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onClear}
                  className="inline-flex items-center gap-1 rounded-full border border-[#e5e9f2] bg-[#f8fafc] px-2.5 py-1 font-medium text-[#344054] transition-colors hover:bg-[#eef2f6]"
                >
                  {chip.label}
                  <X className="h-3 w-3 text-[#667085]" />
                </button>
              ))}

              <span className="inline-flex items-center gap-1 rounded-full bg-[#dff5eb] px-2.5 py-1 font-semibold text-[#0c5c43]">
                Status: Verified Approved
              </span>

              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="ml-1 font-semibold text-[#b42318] hover:underline"
                >
                  Clear All
                </button>
              )}
            </div>

            <p className="text-[#667085]">
              Showing{" "}
              <strong className="font-semibold text-[#101828]">
                {showingFrom}-{showingTo}
              </strong>{" "}
              of{" "}
              <strong className="font-semibold text-[#101828]">
                {filteredBatches.length}
              </strong>{" "}
              approved tuition batches.
            </p>
          </div>
        </section>

        {/* Tuition Cards Grid */}
        {paginatedBatches.length > 0 ? (
          <section className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {paginatedBatches.map((batch) => (
              <TuitionCard key={batch.id} tuition={batch} />
            ))}
          </section>
        ) : (
          <section className="mt-7 rounded-2xl border border-[#e5e9f2] bg-white p-10 text-center">
            <p className="text-base font-semibold text-[#101828]">
              No matching tuition batches found
            </p>
            <p className="mt-1 text-sm text-[#667085]">
              Try adjusting your search keywords or clearing some filters.
            </p>
            <button
              type="button"
              onClick={handleClearAll}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-xl bg-[#0f3d2e] px-5 text-sm font-semibold text-white hover:bg-[#0b2f23]"
            >
              Reset Filters
            </button>
          </section>
        )}

        {/* Pagination Bar */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e9f2] pt-5 text-xs text-[#667085]">
          <p>
            Displaying batch results{" "}
            <strong className="font-semibold text-[#101828]">
              {showingFrom} to {showingTo}
            </strong>{" "}
            of {filteredBatches.length}
          </p>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#e5e9f2] bg-white px-3 font-medium text-[#344054] transition-colors hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setPage(pageNum)}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition-colors ${
                    pageNum === safePage
                      ? "bg-[#0f3d2e] text-white"
                      : "border border-[#e5e9f2] bg-white text-[#344054] hover:bg-[#f8fafc]"
                  }`}
                >
                  {pageNum}
                </button>
              )
            )}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#e5e9f2] bg-white px-3 font-medium text-[#344054] transition-colors hover:bg-[#f8fafc] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </main>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-[#667085]">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-lg border border-[#e5e9f2] bg-[#f8fafc] px-3 text-xs font-medium text-[#101828] outline-none transition-colors focus:border-[#0f3d2e] focus:bg-white sm:text-sm"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}