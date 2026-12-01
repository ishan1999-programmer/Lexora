import { Label } from "@/components/ui/label";
import type { ReactNode } from "react";

export default function SettingsFieldRow({
  id,
  label,
  help,
  children,
}: {
  id: string;
  label: string;
  help: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-2 border-b border-[#2c2c2c] py-[17px] sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-[18px]">
      <div>
        <Label
          htmlFor={id}
          className="text-[13px] font-semibold text-foreground"
        >
          {label}
        </Label>
        <p className="mt-1 text-[13px] leading-[1.45] text-[#85827c]">{help}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}
