import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "../../ui/badge";
import Link from "next/link";

type OperationLabel =
  | "Summarize"
  | "Improve Writing"
  | "Change Tone"
  | "Generate Email"
  | "Translate";

interface DocumentCardProps {
  title: string;
  response: string;
  date: string;
  operation: OperationLabel;
  id: string;
}

export default function DocumentCard({
  title,
  response,
  date,
  operation,
  id,
}: DocumentCardProps) {
  return (
    <Link href={`/documents/${id}`}>
      <Card className="relative min-h-[173px] gap-0 rounded-lg border-[#303030] bg-[#1e1e1e] p-[15px] text-card-foreground shadow-none transition duration-[180ms] ease-out hover:-translate-y-0.5 hover:border-[#494a3d] hover:bg-[#222] cursor-pointer">
        <CardHeader className="flex grid-cols-none items-center justify-between gap-0 p-0">
          <FileText size={15} className="text-[#a7ad78]" strokeWidth={1.7} />
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={`More options for ${title}`}
            className="size-[27px] rounded-md text-[#92908b] hover:border hover:border-[#363636] hover:bg-[#2a2a2a] hover:text-foreground"
          >
            <MoreHorizontal size={15} />
          </Button>
        </CardHeader>
        <CardContent className="px-0 pt-[13px]">
          <CardTitle className="mb-1.5 truncate text-sm font-semibold leading-normal">
            {title}
          </CardTitle>
          <p className="line-clamp-3 text-[12px] leading-[1.55] text-[#99968f]">
            {response}
          </p>
        </CardContent>
        <CardFooter className="mt-auto justify-between gap-2 px-0 pt-[15px]">
          <time className="text-[12px] text-[#74716c]">{date}</time>
          <Badge
            variant="outline"
            className="h-auto rounded border-[#3b3e2d] bg-transparent px-[5px] py-0.5 text-[11px] font-normal text-[#b7bd88]"
          >
            {operation}
          </Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
