import { Button } from "@/components/ui/button";
import { Sparkles, Check } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import HistoryDetailCard from "./HistoryDetailCard";
import { toast } from "sonner";
import { createDocument } from "@/actions/document.action";
import { useState } from "react";

type Operation =
  | "summarize"
  | "improveWriting"
  | "changeTone"
  | "generateEmail"
  | "translate";

const operationLabels: Record<Operation, OperationLabel> = {
  summarize: "Summarize",
  improveWriting: "Improve Writing",
  changeTone: "Change Tone",
  generateEmail: "Generate Email",
  translate: "Translate",
};

interface HistoryItem {
  id: string;
  title: string;
  operation: Operation;
  date: string;
  original: string;
  response: string;
}

type OperationLabel =
  | "Summarize"
  | "Improve Writing"
  | "Change Tone"
  | "Generate Email"
  | "Translate";

type HistoryDetailDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dialogData: HistoryItem;
};

export default function HistoryDetailDialog({
  open,
  onOpenChange,
  dialogData,
}: HistoryDetailDialogProps) {
  const [isDocumentSubmitting, setIsDocumentSubmitting] =
    useState<boolean>(false);
  const [isDocumentSaved, setIsDocumentSaved] = useState<boolean>(false);

  async function handleDocumentSubmit() {
    setIsDocumentSubmitting(true);
    try {
      const response = await createDocument({
        title: dialogData.title,
        response: dialogData.response,
        operation: dialogData.operation,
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="flex h-[min(680px,calc(100vh-2rem))] w-[calc(100%-2rem)] max-h-[calc(100vh-2rem)] max-w-[820px] flex-col gap-0 overflow-hidden rounded-xl border border-[#393939] bg-[#202020] p-0 text-foreground shadow-[0_20px_60px_#0008] ring-0 sm:max-w-[820px]"
      >
        <DialogHeader className="flex flex-row items-center justify-between gap-4 border-b border-[#303030] bg-[linear-gradient(110deg,#24251f_0%,#202020_62%)] px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-[#53583a] bg-[#303326] text-[#c3ca8d] shadow-[0_0_20px_rgba(167,173,120,0.08)]">
              <Sparkles size={18} strokeWidth={1.8} />
            </div>
            <div className="min-w-0">
              <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                <DialogTitle className="truncate text-[15px] font-semibold tracking-[-0.15px] text-[#eeede8] sm:text-base">
                  {operationLabels[dialogData.operation]}
                </DialogTitle>
                <span className="rounded-full border border-[#393a32] bg-[#1b1c19] px-2 py-0.5 text-[10px] font-medium text-[#a5a397]">
                  {dialogData.date}
                </span>
              </div>
              <DialogDescription className="mt-1 text-[12px] leading-relaxed text-[#85837b]">
                Review your original input and generated result.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="grid min-h-0 flex-1 grid-rows-2 gap-3 overflow-hidden p-5 sm:grid-cols-2 sm:grid-rows-1">
          <HistoryDetailCard
            label="Original input"
            value={dialogData.original}
          />

          <HistoryDetailCard
            label="Generated result"
            value={dialogData.response}
          />
        </div>
        <Separator className="bg-[#303030]" />
        <DialogFooter className="flex-row flex-wrap justify-end gap-2 px-5 py-3.5">
          <DialogClose
            render={
              <Button
                type="button"
                variant="outline"
                size="xs"
                className="h-8 rounded-md border-[#393939] bg-[#242424] px-3 text-[13px] text-[#deddd8] hover:bg-[#303030]"
              />
            }
          >
            Close
          </DialogClose>
          <Button
            type="button"
            size="xs"
            className="h-8 rounded-md border border-primary bg-primary px-3 text-[13px] font-semibold text-primary-foreground hover:bg-[#b4ba88]"
            disabled={
              isDocumentSubmitting ||
              isDocumentSaved 
            }
            onClick={handleDocumentSubmit}
          >
            {isDocumentSubmitting && <Spinner data-icon="inline-start" />}
            {isDocumentSaved  ? (
              <>
                <Check data-icon="inline-start" />
                Saved
              </>
            ) : (
              "Save as Document"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
