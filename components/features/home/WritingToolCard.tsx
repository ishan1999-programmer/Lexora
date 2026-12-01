import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { type LucideIcon } from "lucide-react";

interface WritingToolCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
}

export default function WritingToolCard({
  title,
  description,
  icon: Icon,
}: WritingToolCardProps) {
  return (
    <Card className="min-h-[142px] cursor-pointer gap-0 rounded-lg border-[#303030] bg-[#1d1d1d] p-[15px] text-card-foreground shadow-none transition duration-[180ms] ease-out hover:-translate-y-0.5 hover:border-[#50553a] hover:bg-[#242424]">
      <CardHeader className="block p-0">
        <div className="mb-[13px] grid size-[30px] place-items-center rounded-[7px] bg-[#2b2d22] text-primary">
          <Icon size={15} strokeWidth={1.8} />
        </div>
        <CardTitle className="text-sm font-semibold leading-normal">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0 pt-[5px]">
        <CardDescription className="text-[13px] leading-[1.45]">
          {description}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
