import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
export default function SelectDropdown({
  label,
  options,
  optionValue,
  optionKey,
  handleSelectedOptionsChange,
}: {
  label: string;
  options: string[];
  optionValue: string;
  optionKey: string;
  handleSelectedOptionsChange: (key: string, value: string) => void;
}) {
  return (
    <label className="flex items-center gap-2">
      <span className="text-[12px] text-[#77756f]">{label}</span>
      <Select
        defaultValue={options[0]}
        value={optionValue}
        onValueChange={(value) =>
          handleSelectedOptionsChange(optionKey, value || "")
        }
      >
        <SelectTrigger
          size="sm"
          className="h-[27px] min-w-[88px] rounded-[5px] border-[#393939] bg-[#282828] px-2 py-0 text-[12px] text-[#d3d1cc] shadow-none hover:bg-[#303030]"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="rounded-md border-[#393939] bg-[#282828] text-[#d3d1cc]">
          {options.map((option) => (
            <SelectItem
              key={option}
              value={option}
              className="rounded-sm text-sm"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </label>
  );
}
