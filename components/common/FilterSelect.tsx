import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FilterSelectProps } from "@/types/filter-select";
import { Operation } from "@/types/operation";

export default function FilterSelect({
  label,
  value,
  onChange,
  items,
}: FilterSelectProps<Operation | "all">) {
  return (
    <Select
      value={value}
      onValueChange={(value) => {
        if (value) {
          onChange(value);
        }
      }}
    >
      <SelectTrigger
        aria-label={label}
        className="h-[33px] w-auto min-w-[140px] rounded-md border-border bg-card px-[9px] text-[13px] text-foreground shadow-none"
      >
        <SelectValue>
          {(val: string) => items.find((item) => item.value === val)?.label}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="border-border bg-popover text-foreground">
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value} className="text-sm">
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
