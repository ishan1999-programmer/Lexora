import { Button } from "@/components/ui/button";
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
import HistoryDetailCard from "./HistoryDetailCard";

type HistoryDetailDialogProps = {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  operation?: string;
  date?: string;
};

export default function HistoryDetailDialog({
  open,
  onOpenChange,
  operation = "Improve writing",
  date = "Today, 10:42 AM",
}: HistoryDetailDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="w-[calc(100%-2rem)] max-h-[calc(100vh-2rem)] min-h-[360px] max-w-[820px] gap-0 rounded-xl border border-[#393939] bg-[#202020] p-0 text-foreground shadow-[0_20px_60px_#0008] ring-0 sm:max-w-[820px]"
      >
        <DialogHeader className="flex flex-row items-center justify-between gap-3 px-5 py-4">
          <div className="min-w-0">
            <DialogTitle className="truncate text-base font-semibold">
              {operation} · {date}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Original input and generated writing result.
            </DialogDescription>
          </div>
          <DialogClose
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close dialog"
                className="size-[30px] shrink-0 rounded-md text-[#92908b] hover:bg-[#2a2a2a] hover:text-foreground"
              />
            }
          >
            ×
          </DialogClose>
        </DialogHeader>
        <Separator className="bg-[#303030]" />
        <div className="grid gap-3 p-5 sm:grid-cols-2">
          <HistoryDetailCard
            label="Original input"
            value="hey maya just wanted to send a quick update that we made good progress on onboarding and i think the new flow is ready to look at whenever you have a chance this week"
          />

          <HistoryDetailCard
            label="Generated result"
            value="Hi Maya, I wanted to share a quick update: we’ve made good progress on the onboarding flow, and the new version is ready for your review. Whenever you have a chance this week, I’d love to hear your thoughts."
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
          >
            Save as Document
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
