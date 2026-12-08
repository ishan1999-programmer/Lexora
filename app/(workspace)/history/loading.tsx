import { Skeleton } from "@/components/ui/skeleton";

function HistoryEntrySkeleton() {
  return (
    <div className="flex gap-4 py-[18px] sm:gap-5">
      <Skeleton className="mt-1 size-8 shrink-0 rounded-md" />
      <div className="min-w-0 flex-1 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Skeleton className="h-4 w-32 rounded-sm" />
          <Skeleton className="h-3 w-28 rounded-sm" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-3.5 w-full rounded-sm" />
          <Skeleton className="h-3.5 w-[88%] rounded-sm" />
        </div>
        <Skeleton className="h-3.5 w-[76%] rounded-sm" />
      </div>
      <Skeleton className="mt-1 hidden size-7 shrink-0 rounded-md sm:block" />
    </div>
  );
}

export default function HistoryLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading history"
      className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]"
    >
      <span className="sr-only">Loading history</span>
      <header className="mb-7 space-y-2">
        <Skeleton className="h-4 w-28 rounded-sm" />
        <Skeleton className="h-9 w-40 rounded-sm" />
        <Skeleton className="h-5 w-72 max-w-full rounded-sm" />
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-[33px] w-[220px] rounded-md" />
        <Skeleton className="h-[33px] w-[164px] rounded-md" />
      </div>

      <section aria-hidden="true" className="mt-5 border-t border-[#303030]">
        {Array.from({ length: 5 }, (_, index) => (
          <div key={index}>
            <HistoryEntrySkeleton />
            {index < 4 && <div className="h-px bg-[#2c2c2c]" />}
          </div>
        ))}
      </section>
    </div>
  );
}
