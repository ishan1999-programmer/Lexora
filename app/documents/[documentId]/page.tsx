import {
  ArrowLeft,
  Check,
  Copy,
  MoreHorizontal,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

// function DocumentToolbar() {
//   return (
//     <div className="flex flex-wrap items-center gap-2 border-b border-[#2b2b2b] pb-4">
//       <div className="flex min-w-0 flex-1 items-center gap-2 text-[13px] text-[#c7c4bd]">
//         <Button
//           type="button"
//           variant="ghost"
//           size="icon-xs"
//           aria-label="Back to documents"
//           className="size-7 shrink-0 rounded-md text-[#92908b] hover:bg-[#2a2a2a]"
//         >
//           <ArrowLeft size={14} />
//         </Button>
//         <span className="shrink-0 text-[#99968f]">My documents</span>
//         <span className="text-[#6c6b68]">/</span>
//         <span className="truncate text-[#ddd]">Q3 product launch announcement</span>
//         <span className="ml-1 shrink-0 text-[12px] text-[#85827c]">· Saved</span>
//       </div>
//       <Button
//         type="button"
//         variant="outline"
//         size="xs"
//         className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:border-[#4a4a4a] hover:bg-[#303030]"
//       >
//         <Sparkles size={12} className="text-primary" />
//         AI assist
//       </Button>
//       <Button
//         type="button"
//         variant="ghost"
//         size="icon-sm"
//         aria-label="Document options"
//         className="size-[31px] rounded-md text-[#92908b] hover:border hover:border-[#363636] hover:bg-[#2a2a2a] hover:text-foreground"
//       >
//         <MoreHorizontal size={16} />
//       </Button>
//     </div>
//   );
// }

function DocumentEditor() {
  return (
    <article className="mx-auto mt-[38px] w-full max-w-[760px]">
      <Input
        aria-label="Document title"
        defaultValue="Q3 product launch announcement"
        className="mb-5 h-auto rounded-none border-0 bg-transparent p-0 font-heading text-[35px] font-bold leading-tight tracking-[-1px] text-foreground shadow-none focus-visible:border-b focus-visible:border-[#555a3e] focus-visible:ring-0 md:text-[35px]"
      />
      <Card className="gap-0 overflow-hidden rounded-[10px] border-[#37382f] bg-[#1e1f1b] p-0 text-[#d4d4cb] shadow-[0_10px_28px_#0002]">
        <CardHeader className="flex grid-cols-none items-center justify-between gap-3 rounded-none px-[17px] py-[7px]">
          <span className="text-[12px] tracking-[0.15px] text-[#8f9083]">
            DOCUMENT CONTENT
          </span>
          <Button
            type="button"
            variant="outline"
            size="xs"
            className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] tracking-normal text-[#deddd8] hover:bg-[#303030]"
          >
            <Copy size={12} />
            Copy content
          </Button>
        </CardHeader>
        <Separator className="bg-[#34352e]" />
        <CardContent className="p-0">
          <Textarea
            aria-label="Document content"
            defaultValue={`We’re excited to share what the team has been building this quarter.\n\nThe new WriteAI experience gives you a quieter, more focused place to work through your words. You can summarize long notes, polish a draft, find the right tone, shape an email, or translate your writing into another language.\n\nWe built these tools to fit naturally into your writing process, so you can spend less time getting started and more time saying what you mean.\n\nWe can’t wait for you to try it. More soon.`}
            className="min-h-[440px] resize-y rounded-none border-0 bg-transparent px-6 py-[23px] text-base leading-[1.9] text-[#d4d4cb] shadow-none focus-visible:ring-0"
          />
        </CardContent>
      </Card>
      <div className="mt-4 flex items-center justify-between text-[12px] text-[#74716c]">
        <span>Last edited today</span>
        <Badge
          variant="outline"
          className="h-auto gap-1 rounded border-[#2c4234] bg-[#243129] px-1.5 py-[3px] text-[12px] font-normal text-[#a8c9b1]"
        >
          <Check size={12} /> Saved
        </Badge>
      </div>
    </article>
  );
}

export default function DocumentPage() {
  return (
    <div className="w-full px-5 pb-[72px] pt-[27px] sm:px-8 lg:px-[42px]">
      {/* <DocumentToolbar /> */}
      <DocumentEditor />
    </div>
  );
}
