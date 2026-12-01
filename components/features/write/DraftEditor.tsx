import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  FileText,
  Languages,
  Mail,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import SelectDropdown from "../../common/SelectDropdown";

const operations = [
  { label: "Summarize", icon: FileText },
  { label: "Improve", icon: WandSparkles },
  { label: "Change tone", icon: Sparkles },
  { label: "Generate email", icon: Mail },
  { label: "Translate", icon: Languages },
];

export default function DraftEditor() {
  return (
    <Card className="min-h-[570px] gap-0 rounded-[9px] border-[#303030] bg-[#1d1d1d] p-0 text-card-foreground shadow-none">
      <CardHeader className="flex grid-cols-none items-center justify-between gap-3 rounded-none border-b border-[#2d2d2d] px-[17px] pb-3 pt-[15px]">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Your draft</h2>
          <p className="mt-0.5 text-[12px] text-[#6c6b68]">
            Start with a thought, rough notes, or a full draft.
          </p>
        </div>
      </CardHeader>
      <div className="border-b border-[#2d2d2d] px-3 pb-[9px] pt-[10px]">
        <div className="flex flex-wrap gap-[5px]">
          {operations.map(({ label, icon: Icon }, index) => (
            <Button
              type="button"
              key={label}
              variant="ghost"
              size="xs"
              className={`h-[29px] rounded-[5px] border px-[9px] text-[12px] transition-colors ${
                index === 0
                  ? "border-[#555b3b] bg-[#303322] text-[#e1e5c8]"
                  : "border-transparent text-[#9b9994] hover:bg-[#282828] hover:text-[#ddd]"
              }`}
            >
              <Icon size={12} />
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex min-h-14 flex-wrap items-center gap-3 border-b border-[#2c2c2c] bg-[#202020] px-[13px] py-[11px]">
        <span className="mr-[-5px] text-[12px] text-[#77756f]">Options</span>
        <SelectDropdown
          label="Length"
          value="Concise"
          options={["Concise", "Balanced", "Detailed"]}
        />
        <SelectDropdown
          label="Format"
          value="Key points"
          options={["Key points", "Paragraph"]}
        />
      </div>
      <Separator className="bg-[#2c2c2c]" />
      <Textarea
        aria-label="Your draft"
        placeholder={
          "Paste or write something here…\n\nTip: A little context helps WriteAI understand what you need."
        }
        className="min-h-[250px] w-full flex-1 resize-none rounded-none border-0 bg-transparent px-[18px] py-[19px] text-[15px] leading-[1.75] text-[#d9d7d2] shadow-none outline-none placeholder:text-[#66645f] focus-visible:ring-0"
      />
      <CardFooter className="flex-wrap justify-between gap-2.5 border-t border-[#2d2d2d] px-[13px] py-2.5">
        <span className="text-[12px] text-[#77756f]">
          0 words · 0 characters
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="xs"
            className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:bg-[#303030]"
          >
            Clear
          </Button>
          <Button
            type="button"
            size="xs"
            className="h-[30px] rounded-md border border-primary bg-primary px-[9px] text-[13px] font-semibold text-primary-foreground hover:bg-[#b4ba88]"
          >
            <Sparkles size={12} />
            Generate
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
