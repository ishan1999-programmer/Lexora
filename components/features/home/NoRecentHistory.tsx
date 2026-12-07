import { History } from "lucide-react";

export default function NoRecentHistory() {
  return (
    <div className="flex min-h-[205px] flex-col items-center justify-center rounded-lg border border-dashed border-[#343434] bg-[#1d1d1d]/60 px-6 py-8 text-center">
      <div className="mb-3 flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
        <History size={18} strokeWidth={1.8} />
      </div>
      <h3 className="text-sm font-semibold text-foreground">
        No recent activity
      </h3>
      <p className="mt-1.5 max-w-[260px] text-[12px] leading-relaxed text-[#8f8d86]">
        Your writing activity will appear here after you use a tool.
      </p>
    </div>
  );
}
