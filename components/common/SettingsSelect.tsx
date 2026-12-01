import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function SettingsSelect({
  id,
  value,
  options,
}: {
  id: string;
  value: string;
  options: string[];
}) {
  return (
    <Select defaultValue={value}>
      <SelectTrigger
        id={id}
        className="h-9 w-full rounded-md border-[#3a3a3a] bg-[#202020] px-[10px] text-[13px] text-[#d4d2cd] shadow-none"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="border-[#393939] bg-[#252525] text-[#d3d1cc]">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-sm">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
