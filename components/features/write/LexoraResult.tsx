import { useEffect, useRef, useState, Dispatch, SetStateAction } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { toast } from "sonner";
import copyToClipboard from "@/utils/copyToClipboard";
import ResultLoading from "@/components/features/write/ResultLoading";
import { createDocument } from "@/actions/document.action";

type Operation =
  | "summarize"
  | "improveWriting"
  | "changeTone"
  | "generateEmail"
  | "translate";

interface LexoraResultProps {
  result: {
    resultText: string;
    resultTitle: string;
    operation: Operation;
  };
  isResultGenerating: boolean;
  isDocumentSubmitting: boolean;
  isDocumentSaved: boolean;
  setDraftText: Dispatch<SetStateAction<string>>;
  setIsDocumentSubmitting: Dispatch<SetStateAction<boolean>>;
  setIsDocumentSaved: Dispatch<SetStateAction<boolean>>;
}

export default function LexoraResult({
  result,
  isResultGenerating,
  isDocumentSubmitting,
  isDocumentSaved,
  setIsDocumentSaved,
  setIsDocumentSubmitting,
  setDraftText,
}: LexoraResultProps) {
  const [isCopied, setIsCopied] = useState(false);
  const copyResetTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function handleDocumentSubmit() {
    setIsDocumentSubmitting(true);
    try {
      const response = await createDocument({
        title: result.resultTitle,
        response: result.resultText,
        operation: result.operation,
      });
      if (response.success) {
        setIsDocumentSaved(true);
        toast.success("Document saved", { position: "top-center" });
      } else {
        throw response.message;
      }
    } catch (error) {
      toast.error("Failed to save document", { position: "top-center" });
    } finally {
      setIsDocumentSubmitting(false);
    }
  }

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
          disabled={
            isResultGenerating ||
            isDocumentSubmitting ||
            result.resultText === ""
          }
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
          disabled={
            isResultGenerating ||
            isDocumentSubmitting ||
            result.resultText === ""
          }
          onClick={() => setDraftText(result.resultText)}
        >
          Replace draft
        </Button>
        <Button
          type="button"
          size="xs"
          className="h-[30px] rounded-md border border-primary bg-primary px-[9px] text-[13px] font-semibold text-primary-foreground hover:bg-[#b4ba88]"
          disabled={
            isResultGenerating ||
            isDocumentSubmitting ||
            isDocumentSaved ||
            result.resultText === ""
          }
          onClick={handleDocumentSubmit}
        >
          {isDocumentSubmitting && <Spinner data-icon="inline-start" />}
          {isDocumentSaved ? (
            <>
              <Check data-icon="inline-start" />
              Saved
            </>
          ) : (
            "Save"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
