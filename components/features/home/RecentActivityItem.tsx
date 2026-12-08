type OperationLabel =
  | "Summarize"
  | "Improve Writing"
  | "Change Tone"
  | "Generate Email"
  | "Translate";
interface RecentActivityItemProps {
  operation: OperationLabel;
  date: string;
  original: string;
  response: string;
}

export default function RecentActivityItem({
  operation,
  date,
  original,
  response,
}: RecentActivityItemProps) {
  return (
    <article className="relative flex gap-[10px] py-[10px]">
      <span className="z-[1] mt-0.5 size-[13px] shrink-0 rounded-full border border-[#626a43] bg-[#292c20]" />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] text-[#c9c7c1]">
          <strong className="font-semibold">{operation}</strong>
        </p>
        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#8f8d86]">
          <span className="text-[#b6bc83]">Original: </span>
          {original}
        </p>
        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#8f8d86]">
          <span className="text-[#b6bc83]">Generated: </span>
          {response}
        </p>
        <time className="mt-[3px] block text-[12px] text-[#6c6b68]">
          {date}
        </time>
      </div>
    </article>
  );
}
