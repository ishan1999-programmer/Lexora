import { useEffect, useRef, useState, Dispatch, SetStateAction } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { toast } from "sonner";
import copyToClipboard from "@/utils/copyToClipboard";
import ResultLoading from "@/components/features/write/ResultLoading";

interface LexoraResultProps {
  result: {
    resultText: string;
    resultTitle: string;
  };
  isResultGenerating: boolean;
  setDraftText: Dispatch<SetStateAction<string>>;
}

export default function LexoraResult({
  result,
  isResultGenerating,
  setDraftText,
}: LexoraResultProps) {
  const [isCopied, setIsCopied] = useState(false);
  const copyResetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyResetTimeout.current) {
        clearTimeout(copyResetTimeout.current);
      }
    };
  }, []);

  async function handleCopyText() {
    try {
      await copyToClipboard(result.resultText);
      setIsCopied(true);
      if (copyResetTimeout.current) {
        clearTimeout(copyResetTimeout.current);
      }
      copyResetTimeout.current = setTimeout(() => {
        setIsCopied(false);
        copyResetTimeout.current = null;
      }, 2000);
    } catch {
      toast.error("Failed to copy", { position: "top-center" });
    }
  }
  return (
    <Card className="min-h-[570px] gap-0 rounded-[9px] border-[#303030] bg-[#1d1d1d] p-0 text-card-foreground shadow-none">
      <CardHeader className="flex grid-cols-none items-center justify-between gap-3 rounded-none border-b border-[#2d2d2d] px-[17px] pb-3 pt-[15px]">
        <div>
          <h2 className="text-sm font-semibold text-foreground">
            Lexora result
          </h2>
          <p className="mt-0.5 text-[12px] text-[#6c6b68]">
            A first pass, ready for your judgment.
          </p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 whitespace-pre-wrap px-5 py-5 text-[15px] leading-[1.8] text-[#d9d7d2]">
        {isResultGenerating ? <ResultLoading /> : result.resultText}
      </CardContent>
      <CardFooter className="flex-wrap gap-1.5 border-t border-[#2d2d2d] px-[13px] py-[11px]">
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:bg-[#303030]"
          disabled={isResultGenerating}
          onClick={handleCopyText}
          aria-label={isCopied ? "Copied to clipboard" : "Copy result"}
        >
          {isCopied ? <Check size={12} /> : <Copy size={12} />}
          {isCopied ? "Copied" : "Copy"}
        </Button>
        <span className="flex-1" />
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:bg-[#303030]"
          disabled={isResultGenerating}
          onClick={() => setDraftText(result.resultText)}
        >
          Replace draft
        </Button>
        <Button
          type="button"
          size="xs"
          className="h-[30px] rounded-md border border-primary bg-primary px-[9px] text-[13px] font-semibold text-primary-foreground hover:bg-[#b4ba88]"
          disabled={isResultGenerating}
        >
          <Check size={12} /> Save
        </Button>
      </CardFooter>
    </Card>
  );
}
