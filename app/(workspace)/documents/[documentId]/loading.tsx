import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function DocumentLoading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading document"
      className="w-full px-5 pb-[72px] pt-[27px] sm:px-8 lg:px-[42px]"
    >
      <span className="sr-only">Loading document</span>
      <article className="mx-auto mt-[38px] w-full max-w-[760px]">
        <Skeleton className="mb-5 h-[42px] w-3/4 max-w-[520px] rounded-sm" />

        <Card className="min-h-[480px] gap-0 overflow-hidden rounded-[10px] border-[#37382f] bg-[#1e1f1b] p-0 shadow-none">
          <CardHeader className="flex grid-cols-none items-center justify-between gap-3 rounded-none px-[17px] py-[7px]">
            <Skeleton className="h-3 w-[122px] rounded-sm" />
            <Skeleton className="h-[30px] w-[112px] rounded-md" />
          </CardHeader>
          <Separator className="bg-[#34352e]" />
          <CardContent className="space-y-4 px-6 py-[23px]">
            <Skeleton className="h-4 w-full rounded-sm" />
            <Skeleton className="h-4 w-[96%] rounded-sm" />
            <Skeleton className="h-4 w-[84%] rounded-sm" />
            <Skeleton className="mt-7 h-4 w-full rounded-sm" />
            <Skeleton className="h-4 w-[93%] rounded-sm" />
            <Skeleton className="h-4 w-[88%] rounded-sm" />
            <Skeleton className="mt-7 h-4 w-[98%] rounded-sm" />
            <Skeleton className="h-4 w-[76%] rounded-sm" />
          </CardContent>
        </Card>
      </article>
    </div>
  );
}
