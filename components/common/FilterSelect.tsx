import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FilterSelectProps } from "@/types/filter-select";
import { operationLabels, Operation } from "@/types/operation";

export default function FilterSelect({
  label,
  value,
  onChange,
  items,
}: FilterSelectProps<Operation | "all">) {
  console.log("items", items);

  return (
    <Select
      value={value}
      onValueChange={(value) => {
        if (value) {
          console.log("value", value);
          onChange(value);
        }
      }}
    >
      <SelectTrigger
        aria-label={label}
        className="h-[33px] w-auto min-w-[140px] rounded-md border-[#343434] bg-[#202020] px-[9px] text-[13px] text-[#c5c3bd] shadow-none"
      >
        <SelectValue>
          {(val: string) => items.find((item) => item.value === val)?.label}
        </SelectValue>
      </SelectTrigger>
      <SelectContent className="border-[#393939] bg-[#252525] text-[#d3d1cc]">
        {items.map((item) => (
          <SelectItem key={item.value} value={item.value} className="text-sm">
            {item.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
