import { FileText } from "lucide-react";

export default function NoRecentDocuments() {
  return (
    <div className="flex min-h-[205px] flex-col items-center justify-center rounded-lg border border-dashed border-[#343434] bg-[#1d1d1d]/60 px-6 py-8 text-center">
      <div className="mb-3 flex size-10 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
        <FileText size={18} strokeWidth={1.8} />
      </div>
      <h3 className="text-sm font-semibold text-foreground">
        No recent documents
      </h3>
      <p className="mt-1.5 max-w-[260px] text-[12px] leading-relaxed text-[#8f8d86]">
        Documents you save will show up here for quick access.
      </p>
    </div>
  );
}
