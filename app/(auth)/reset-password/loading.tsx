import { Skeleton } from "@/components/ui/skeleton";

export default function ResetPasswordLoading() {
  return (
    <main
      aria-label="Loading password reset page"
      className="relative flex min-h-[calc(100svh-3rem)] w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_-2rem,rgba(167,173,120,0.12),transparent_55%)] px-5 py-8 sm:px-8"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 rounded-full bg-primary/[0.045] blur-[120px]" />

      <div className="relative w-full max-w-[440px]">
        <div className="mb-6 flex flex-col items-center gap-2">
          <Skeleton className="mb-1 size-12 rounded-xl" />
          <Skeleton className="h-8 w-28" />
          <Skeleton className="h-4 w-44" />
        </div>

        <div className="rounded-2xl border border-border bg-card/95 px-6 pb-6 pt-6 shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:px-7 sm:pb-7 sm:pt-7">
          <div className="mb-5 flex flex-col gap-3">
            <Skeleton className="mb-1 size-11 rounded-xl" />
            <Skeleton className="h-6 w-52" />
            <Skeleton className="h-4 w-full max-w-[330px]" />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-full rounded-xl" />
            </div>
            <div className="space-y-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-10 w-full rounded-xl" />
            </div>
            <Skeleton className="h-3 w-[85%]" />
            <Skeleton className="h-10 w-full rounded-xl" />
          </div>

          <div className="mt-6 flex justify-center border-t border-border pt-4">
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      </div>
    </main>
  );
}
