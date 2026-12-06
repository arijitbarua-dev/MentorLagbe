export default function DashboardLoading() {
  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <div className="h-36 animate-pulse rounded-2xl bg-slate-200/80 dark:bg-slate-800/70" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-28 animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800/70"
          />
        ))}
      </div>

      <div className="h-64 animate-pulse rounded-xl bg-slate-200/80 dark:bg-slate-800/70" />
    </div>
  );
}

