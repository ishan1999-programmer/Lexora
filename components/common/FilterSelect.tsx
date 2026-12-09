import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FilterSelectProps } from "@/types/filter-select";

export default function FilterSelect({
  label,
  value,
  items,
}: FilterSelectProps) {
  return (
    <Select defaultValue={value}>
      <SelectTrigger
        aria-label={label}
        className="h-[33px] w-auto min-w-[140px] rounded-md border-[#343434] bg-[#202020] px-[9px] text-[13px] text-[#c5c3bd] shadow-none"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="border-[#393939] bg-[#252525] text-[#d3d1cc]">
        {items.map((item) => (
          <SelectItem key={item} value={item} className="text-sm">
            {item}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
