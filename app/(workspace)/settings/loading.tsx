import { Skeleton } from "@/components/ui/skeleton";

function SettingsRowSkeleton({ controlWidth }: { controlWidth: string }) {
  return (
    <div className="grid grid-cols-1 items-start gap-2 border-b border-border py-[17px] sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-[18px]">
      <div className="space-y-2">
        <Skeleton className="h-4 w-24 rounded-sm" />
        <Skeleton className="h-3 w-36 max-w-full rounded-sm" />
      </div>
      <Skeleton className={`h-[35px] w-full max-w-full rounded-md ${controlWidth}`} />
    </div>
  );
}

export default function SettingsLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading settings"
      className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]"
    >
      <span className="sr-only">Loading settings</span>
      <header className="mb-7 space-y-2">
        <Skeleton className="h-4 w-24 rounded-sm" />
        <Skeleton className="h-9 w-40 rounded-sm" />
        <Skeleton className="h-5 w-72 max-w-full rounded-sm" />
      </header>

      <div className="grid grid-cols-1 items-start gap-7 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-11">
        <nav
          aria-hidden="true"
          className="flex gap-1 overflow-hidden border-b border-border pb-2 sm:flex-col sm:border-b-0 sm:border-r sm:pb-0 sm:pr-[14px]"
        >
          <Skeleton className="h-[35px] w-[78px] shrink-0 rounded-[5px] sm:w-full" />
          <Skeleton className="h-[35px] w-[94px] shrink-0 rounded-[5px] sm:w-full" />
          <Skeleton className="h-[35px] w-[142px] shrink-0 rounded-[5px] sm:w-full" />
          <Skeleton className="h-[35px] w-[76px] shrink-0 rounded-[5px] sm:w-full" />
        </nav>

        <section className="w-full max-w-[690px]">
          <div className="space-y-2">
            <Skeleton className="h-6 w-28 rounded-sm" />
            <Skeleton className="h-4 w-64 max-w-full rounded-sm" />
          </div>
          <div className="pt-[6px]">
            <SettingsRowSkeleton controlWidth="sm:max-w-[430px]" />
            <SettingsRowSkeleton controlWidth="sm:max-w-[430px]" />
            <SettingsRowSkeleton controlWidth="sm:max-w-[180px]" />
          </div>
          <div className="mt-[18px] flex justify-end">
            <Skeleton className="h-8 w-[112px] rounded-md" />
          </div>
        </section>
      </div>
    </div>
  );
}
