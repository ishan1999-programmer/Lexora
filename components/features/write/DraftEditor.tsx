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
  Check,
  type LucideIcon,
} from "lucide-react";
import SelectDropdown from "../../common/SelectDropdown";
import { toast } from "sonner";
import { useState, Dispatch, SetStateAction, useEffect } from "react";

interface DraftEditorProps {
  draftText: string;
  setDraftText: Dispatch<SetStateAction<string>>;
  setResult: Dispatch<
    SetStateAction<{
      resultText: string;
      resultTitle: string;
      operation: Operation;
    }>
  >;
  setIsResultGenerating: Dispatch<SetStateAction<boolean>>;
  setIsDocumentSaved: Dispatch<SetStateAction<boolean>>;
  isResultGenerating: boolean;
  isDocumentSubmitting: boolean;
  defaultOperation: string;
}

type Operation =
  | "summarize"
  | "improveWriting"
  | "changeTone"
  | "generateEmail"
  | "translate";

interface Option {
  key: string;
  label: string;
  inputType: "select" | "button";
  value: string;
  options?: string[];
}

type OperationOptionsMap = Record<Operation, Option[]>;

const operations: { label: string; icon: LucideIcon; value: Operation }[] = [
  { label: "Summarize", icon: FileText, value: "summarize" },
  { label: "Improve", icon: WandSparkles, value: "improveWriting" },
  { label: "Change tone", icon: Sparkles, value: "changeTone" },
  { label: "Generate email", icon: Mail, value: "generateEmail" },
  { label: "Translate", icon: Languages, value: "translate" },
];

function isValidOperation(operation: string): operation is Operation {
  return operations.some((op) => op.value === operation);
}

const operationOptionsMap: OperationOptionsMap = {
  summarize: [
    {
      key: "length",
      label: "Length",
      value: "Concise",
      inputType: "select",
      options: ["Concise", "Balanced", "Detailed"],
    },
    {
      key: "format",
      label: "Format",
      value: "Paragraph",
      inputType: "select",
      options: ["Paragraph", "Bullet Points"],
    },
  ],
  improveWriting: [
    {
      key: "focus",
      label: "Focus",
      value: "Clarity and flow",
      inputType: "select",
      options: [
        "Clarity and flow",
        "Grammar",
        "Conciseness",
        "Professional polish",
      ],
    },
  ],
  changeTone: [
    {
      key: "tone",
      label: "Tone",
      value: "Professional",
      inputType: "select",
      options: [
        "Professional",
        "Friendly",
        "Confident",
        "Academic",
        "Empathetic",
      ],
    },
  ],
  generateEmail: [
    {
      key: "purpose",
      label: "Purpose",
      value: "Follow-up",
      inputType: "select",
      options: ["Follow-up", "Introduction", "Request", "Announcement"],
    },
    {
      key: "tone",
      label: "Tone",
      value: "Warm and professional",
      inputType: "select",
      options: ["Warm and professional", "Friendly", "Formal"],
    },
    {
      key: "subject",
      label: "Subject",
      value: "yes",
      inputType: "button",
    },
  ],
  translate: [
    {
      key: "from",
      label: "From",
      value: "English",
      inputType: "select",
      options: ["English", "Hindi", "Spanish", "French"],
    },
    {
      key: "to",
      label: "To",
      value: "Hindi",
      inputType: "select",
      options: ["English", "Hindi", "Spanish", "French"],
    },
  ],
};

export default function DraftEditor({
  draftText,
  setDraftText,
  setResult,
  setIsResultGenerating,
  isResultGenerating,
  isDocumentSubmitting,
  setIsDocumentSaved,
  defaultOperation,
}: DraftEditorProps) {
  const [operation, setOperation] = useState<Operation>(
    isValidOperation(defaultOperation) ? defaultOperation : "summarize",
  );
  const [selectedOptions, setSelectedOptions] = useState<Option[]>(
    operationOptionsMap[operation],
  );

  function handleSelectedOptionsChange(key: string, value: string) {
    setSelectedOptions((prev) => {
      return prev.map((val) =>
        val.key === key ? { ...val, value: value } : val,
      );
    });
  }

  async function handleGenerateResult() {
    setIsResultGenerating(true);
    const data = prepareInput();
    try {
      const response = await fetch("/api/ai/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const jsonResponse = await response.json();
      setResult(jsonResponse.data);
      setIsDocumentSaved(false);
    } catch (error) {
      toast.error("Failed to generate", { position: "top-center" });
    } finally {
      setIsResultGenerating(false);
    }
  }

  useEffect(() => {
    if (!isValidOperation(defaultOperation)) {
      setOperation("summarize");
      setSelectedOptions(operationOptionsMap["summarize"]);
    } else {
      setOperation(defaultOperation);
      setSelectedOptions(operationOptionsMap[defaultOperation]);
    }
  }, [defaultOperation]);

  function prepareInput() {
    const options = selectedOptions.reduce<Record<string, string>>(
      (acc, curr) => {
        acc[curr.label] = curr.value;
        return acc;
      },
      {},
    );

    return {
      text: draftText,
      operation,
      options,
    };
  }

  const draftTextChars = draftText.length;
  const draftTextWords =
    draftText.trim() === "" ? 0 : draftText.trim().split(/\s+/).length;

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
          {operations.map(({ value, label, icon: Icon }) => (
            <Button
              type="button"
              key={label}
              variant="ghost"
              size="xs"
              className={`h-[29px] rounded-[5px] border px-[9px] text-[12px] transition-colors ${
                value === operation
                  ? "border-[#555b3b] bg-[#303322] text-[#e1e5c8]"
                  : "border-transparent text-[#9b9994] hover:bg-[#282828] hover:text-[#ddd]"
              }`}
              onClick={() => {
                setOperation(value);
                setSelectedOptions(operationOptionsMap[value]);
              }}
            >
              <Icon size={12} />
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className="flex min-h-14 flex-wrap items-center gap-3 border-b border-[#2c2c2c] bg-[#202020] px-[13px] py-[11px]">
        <span className="mr-[-5px] text-[12px] text-[#77756f]">Options</span>
        {selectedOptions.map(({ key, inputType, label, options, value }) => {
          if (inputType === "select") {
            return (
              <SelectDropdown
                key={key}
                label={label}
                optionValue={value}
                optionKey={key}
                options={options || []}
                handleSelectedOptionsChange={handleSelectedOptionsChange}
              />
            );
          } else {
            return (
              <Button
                type="button"
                key={label}
                variant="ghost"
                size="xs"
                className={`h-[29px] rounded-[5px] border px-[9px] text-[12px] transition-colors ${
                  value === "yes"
                    ? "border-[#555b3b] bg-[#303322] text-[#e1e5c8]"
                    : "border-transparent text-[#9b9994] hover:bg-[#282828] hover:text-[#ddd]"
                }`}
                onClick={() =>
                  handleSelectedOptionsChange(
                    "subject",
                    value === "yes" ? "no" : "yes",
                  )
                }
              >
                {label}
                {value === "yes" && <Check size={12} />}
              </Button>
            );
          }
        })}
      </div>
      <Separator className="bg-[#2c2c2c]" />
      <Textarea
        aria-label="Your draft"
        placeholder={
          "Paste or write something here…\n\nTip: A little context helps Lexora understand what you need."
        }
        className="min-h-[250px] w-full flex-1 resize-none rounded-none border-0 bg-transparent px-[18px] py-[19px] text-[15px] leading-[1.75] text-[#d9d7d2] shadow-none outline-none placeholder:text-[#66645f] focus-visible:ring-0"
        value={draftText}
        onChange={(e) => setDraftText(e.target.value)}
      />
      <CardFooter className="flex-wrap justify-between gap-2.5 border-t border-[#2d2d2d] px-[13px] py-2.5">
        <span className="text-[12px] text-[#77756f]">
          {`${draftTextWords} words · ${draftTextChars} characters`}
        </span>
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="xs"
            className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:bg-[#303030]"
            onClick={() => setDraftText("")}
          >
            Clear
          </Button>
          <Button
            type="button"
            size="xs"
            className="h-[30px] rounded-md border border-primary bg-primary px-[9px] text-[13px] font-semibold text-primary-foreground hover:bg-[#b4ba88]"
            onClick={handleGenerateResult}
            disabled={
              isResultGenerating || isDocumentSubmitting || draftText === ""
            }
          >
            <Sparkles size={12} />
            Generate
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
