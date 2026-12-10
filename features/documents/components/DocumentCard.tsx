import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import type { DocumentCardProps } from "@/features/documents/types/document";

export default function DocumentCard({
  title,
  response,
  date,
  operation,
  id,
}: DocumentCardProps) {
  return (
    <Link href={`/documents/${id}`}>
      <Card className="relative min-h-[173px] gap-0 rounded-lg border-border bg-card p-[15px] text-card-foreground shadow-none transition duration-[180ms] ease-out hover:-translate-y-0.5 hover:border-primary/60 hover:bg-muted cursor-pointer">
        <CardHeader className="flex grid-cols-none items-center justify-between gap-0 p-0">
          <FileText size={15} className="text-primary" strokeWidth={1.7} />
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={`More options for ${title}`}
            className="size-[27px] rounded-md text-muted-foreground hover:border hover:border-border hover:bg-muted hover:text-foreground"
          >
            <MoreHorizontal size={15} />
          </Button>
        </CardHeader>
        <CardContent className="px-0 pt-[13px]">
          <CardTitle className="mb-1.5 truncate text-sm font-semibold leading-normal">
            {title}
          </CardTitle>
          <p className="line-clamp-3 text-[12px] leading-[1.55] text-muted-foreground">
            {response}
          </p>
        </CardContent>
        <CardFooter className="mt-auto justify-between gap-2 px-0 pt-[15px]">
          <time className="text-[12px] text-muted-foreground">{date}</time>
          <Badge
            variant="outline"
            className="h-auto rounded border-border bg-transparent px-[5px] py-0.5 text-[11px] font-normal text-primary"
          >
            {operation}
          </Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
