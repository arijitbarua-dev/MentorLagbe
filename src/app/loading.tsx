export default function Loading() {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-4">
        <div className="size-10 animate-spin rounded-full border-4 border-[#d9f6eb] border-t-[#0b3d2c]" />
        <p className="text-sm font-medium text-slate-500">
          Loading MentorLagbe...
        </p>
      </div>
    </div>
  );
}

