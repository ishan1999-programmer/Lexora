import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  title,
  link,
}: {
  title: string;
  link?: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="font-heading text-[15px] font-semibold tracking-[-0.25px] text-foreground">
        {title}
      </h2>
      {link && (
        <Button
          variant="link"
          size="xs"
          className="h-auto gap-1 p-0 text-[11px] text-[#b6bc83] no-underline hover:text-[#d0d59d] hover:no-underline"
        >
          {link} <ArrowRight size={12} />
        </Button>
      )}
    </div>
  );
}
