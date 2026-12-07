import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function DocumentCardSkeleton() {
  return (
    <Card
      aria-hidden="true"
      className="min-h-[173px] gap-0 rounded-lg border-[#303030] bg-[#1e1e1e] p-[15px] shadow-none"
    >
      <CardHeader className="flex grid-cols-none items-center justify-between gap-0 p-0">
        <Skeleton className="size-[15px] rounded-sm" />
        <Skeleton className="size-[27px] rounded-md" />
      </CardHeader>
      <CardContent className="space-y-2 px-0 pt-[13px]">
        <Skeleton className="mb-1.5 h-4 w-3/5 rounded-sm" />
        <Skeleton className="h-3 w-full rounded-sm" />
        <Skeleton className="h-3 w-[92%] rounded-sm" />
        <Skeleton className="h-3 w-2/3 rounded-sm" />
      </CardContent>
      <CardFooter className="mt-auto justify-between gap-2 px-0 pt-[15px]">
        <Skeleton className="h-3 w-12 rounded-sm" />
        <Skeleton className="h-5 w-[92px] rounded" />
      </CardFooter>
    </Card>
  );
}

export default function DocumentsLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading documents"
      className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]"
    >
      <span className="sr-only">Loading documents</span>
      <header className="mb-7 flex items-start justify-between gap-5">
        <div className="space-y-2">
          <Skeleton className="h-4 w-32 rounded-sm" />
          <Skeleton className="h-9 w-56 rounded-sm" />
          <Skeleton className="h-5 w-72 max-w-full rounded-sm" />
        </div>
        <Skeleton className="h-9 w-[140px] shrink-0 rounded-md" />
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-[33px] w-[220px] rounded-md" />
        <Skeleton className="h-[33px] w-[164px] rounded-md" />
        <Skeleton className="h-[33px] w-[148px] rounded-md" />
        <div className="flex h-[33px] items-center gap-1 rounded-md border border-[#343434] bg-[#202020] p-0.5">
          <Skeleton className="size-6 rounded-[4px]" />
          <Skeleton className="size-6 rounded-[4px]" />
        </div>
      </div>

      <section
        aria-hidden="true"
        className="mt-[17px] grid grid-cols-1 gap-[13px] sm:grid-cols-2 xl:grid-cols-3"
      >
        {Array.from({ length: 6 }, (_, index) => (
          <DocumentCardSkeleton key={index} />
        ))}
      </section>
    </div>
  );
}
