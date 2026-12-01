interface RecentActivityItemProps {
  operation: string;
  detail: string;
  date: string;
}

export default function RecentActivityItem({
  operation,
  detail,
  date,
}: RecentActivityItemProps) {
  return (
    <article className="relative flex gap-[10px] py-[10px]">
      <span className="z-[1] mt-0.5 size-[13px] shrink-0 rounded-full border border-[#626a43] bg-[#292c20]" />
      <div>
        <p className="text-[13px] text-[#c9c7c1]">
          <strong className="font-semibold">{operation}</strong>
          <span className="text-muted-foreground"> · {detail}</span>
        </p>
        <time className="mt-[3px] block text-[12px] text-[#6c6b68]">
          {date}
        </time>
      </div>
    </article>
  );
}
