import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HistoryEntryProps {
  operation: string;
  date: string;
  original: string;
  result: string;
}

export default function HistoryEntry({
  operation,
  date,
  original,
  result,
}: HistoryEntryProps) {
  return (
    <article className="grid grid-cols-[minmax(100px,125px)_minmax(0,1fr)_30px] items-start gap-3 px-2 py-4 transition-colors hover:bg-[#202020] sm:gap-[17px] cursor-pointer">
      <div>
        <h2 className="text-[13px] font-semibold text-[#b6bc83]">
          {operation}
        </h2>
        <time className="mt-[5px] block text-[12px] text-[#777]">{date}</time>
      </div>
      <div className="min-w-0 text-[13px] leading-[1.55] text-[#bbb8b2]">
        <p className="line-clamp-2">
          <strong className="font-medium text-[#777]">Original</strong>
          <span> · {original}</span>
        </p>
        <p className="mt-[5px] line-clamp-2 text-[#8f8c86]">
          <strong className="font-medium text-[#777]">Result</strong>
          <span> · {result}</span>
        </p>
      </div>
    </article>
  );
}
