import { History } from "lucide-react";

export default function NoRecentHistory() {
  return (
    <div className="flex min-h-[205px] flex-col items-center justify-center rounded-lg  px-6 py-8 text-center">
      <div className="mb-3 flex size-10 items-center justify-center rounded-xl  text-primary">
        <History size={18} strokeWidth={1.8} />
      </div>
      <h3 className="text-sm font-semibold text-foreground">
        No recent activity
      </h3>
      <p className="mt-1.5 max-w-[260px] text-[12px] leading-relaxed text-muted-foreground">
        Your writing activity will appear here after you use a tool.
      </p>
    </div>
  );
}
