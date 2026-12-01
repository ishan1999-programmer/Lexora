import { Check, Copy, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

export default function LexoraResult() {
  return (
    <Card className="min-h-[570px] gap-0 rounded-[9px] border-[#303030] bg-[#1d1d1d] p-0 text-card-foreground shadow-none">
      <CardHeader className="flex grid-cols-none items-center justify-between gap-3 rounded-none border-b border-[#2d2d2d] px-[17px] pb-3 pt-[15px]">
        <div>
          <h2 className="text-xs font-semibold text-foreground">
            Lexora result
          </h2>
          <p className="mt-0.5 text-[10px] text-[#6c6b68]">
            A first pass, ready for your judgment.
          </p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 whitespace-pre-wrap px-5 py-5 text-[13px] leading-[1.8] text-[#d9d7d2]">
        <p>
          Hi Maya,
          <br />
          <br />
          I wanted to share a quick update: we’ve made good progress on the
          onboarding flow, and the new version is ready for your review.
          Whenever you have a chance this week, I’d love to hear your thoughts.
          <br />
          <br />
          Thanks,
          <br />
          Sam
        </p>
      </CardContent>
      <CardFooter className="flex-wrap gap-1.5 border-t border-[#2d2d2d] px-[13px] py-[11px]">
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[11px] text-[#deddd8] hover:bg-[#303030]"
        >
          <Copy size={12} /> Copy
        </Button>
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[11px] text-[#deddd8] hover:bg-[#303030]"
        >
          <RefreshCw size={12} /> Regenerate
        </Button>
        <span className="flex-1" />
        <Button
          type="button"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[11px] text-[#deddd8] hover:bg-[#303030]"
        >
          Replace draft
        </Button>
        <Button
          type="button"
          size="xs"
          className="h-[30px] rounded-md border border-primary bg-primary px-[9px] text-[11px] font-semibold text-primary-foreground hover:bg-[#b4ba88]"
        >
          <Check size={12} /> Save
        </Button>
      </CardFooter>
    </Card>
  );
}
