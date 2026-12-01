import { Card, CardContent, CardHeader } from "@/components/ui/card";

export default function HistoryDetailCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <Card className="gap-0 rounded-md border-[#343434] bg-[#202020] p-0 text-card-foreground shadow-none">
      <CardHeader className="block p-3.5 pb-0">
        <h3 className="text-[12px] font-medium uppercase tracking-[0.6px] text-[#85827c]">
          {label}
        </h3>
      </CardHeader>
      <CardContent className="px-3.5 pb-3.5 pt-2">
        <p className="whitespace-pre-wrap text-[14px] leading-[1.7] text-[#d0cec8]">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
