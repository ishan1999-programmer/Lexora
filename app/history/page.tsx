import { ArrowUpRight, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import HistoryDetailDialog from "@/components/common/HistoryDetailDialog";

const operations = [
  "All operations",
  "Summarize",
  "Improve writing",
  "Change tone",
  "Generate email",
  "Translate",
];

const historyItems = [
  {
    operation: "Improve writing",
    date: "Today, 10:42 AM",
    original:
      "hey maya just wanted to send a quick update that we made good progress on onboarding and i think the new flow is ready to look at whenever you have a chance this week",
    result:
      "Hi Maya, I wanted to share a quick update: we’ve made good progress on the onboarding flow, and the new version is ready for your review. Whenever you have a chance this week, I’d love to hear your thoughts.",
  },
  {
    operation: "Generate email",
    date: "Yesterday, 4:18 PM",
    original:
      "Follow up with Jordan after the design meetup. Mention the onboarding project and ask about a short call next week.",
    result:
      "Subject: Great meeting you\n\nHi Jordan, It was great meeting you at the design meetup. I enjoyed hearing about your onboarding work and would love to continue the conversation…",
  },
  {
    operation: "Summarize",
    date: "Nov 27, 11:06 AM",
    original:
      "Our team has spent the last month speaking with independent studio owners. They told us that project updates are scattered across email, chat, and meeting notes…",
    result:
      "Key points · Studio owners struggle to keep project updates in one place. A shared project brief helped teams make decisions faster and spend less time searching for context…",
  },
  {
    operation: "Change tone",
    date: "Nov 26, 2:31 PM",
    original:
      "Please send the updated proposal by Thursday afternoon. We need time to review it before the client meeting on Friday.",
    result:
      "Hi there, when you have a chance, could you send over the updated proposal by Thursday afternoon? That will give us time to review everything before Friday’s client meeting. Thanks so much!",
  },
  {
    operation: "Translate",
    date: "Nov 24, 9:15 AM",
    original:
      "Thank you for making the time to meet with us. I enjoyed hearing about your team and will send a short recap by the end of the week.",
    result:
      "Gracias por dedicar tiempo a reunirse con nosotros. Me encantó conocer a su equipo y enviaré un breve resumen antes de que termine la semana.",
  },
];

function PageHeader() {
  return (
    <header className="mb-7">
      <p className="mb-2 text-[11px] text-muted-foreground">Your activity</p>
      <h1 className="mb-[7px] font-heading text-[27px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
        History
      </h1>
      <p className="text-[13px] text-muted-foreground">
        A record of the ideas you have worked through.
      </p>
    </header>
  );
}

function HistoryToolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <label className="flex h-[33px] min-w-[220px] flex-1 items-center gap-[7px] rounded-md border border-[#343434] bg-[#202020] px-[9px] text-[#777] sm:flex-none">
        <Search size={14} />
        <Input
          aria-label="Search history"
          placeholder="Search history…"
          className="h-auto w-full rounded-none border-0 bg-transparent p-0 text-[11px] text-foreground shadow-none outline-none placeholder:text-[#777] focus-visible:ring-0 sm:w-[190px]"
        />
      </label>
      <Select defaultValue="All operations">
        <SelectTrigger
          aria-label="Filter by operation"
          className="h-[33px] w-auto min-w-[145px] rounded-md border-[#343434] bg-[#202020] px-[9px] text-[11px] text-[#c5c3bd] shadow-none"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="border-[#393939] bg-[#252525] text-[#d3d1cc]">
          {operations.map((operation) => (
            <SelectItem key={operation} value={operation} className="text-xs">
              {operation}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function HistoryEntry({
  operation,
  date,
  original,
  result,
}: (typeof historyItems)[number]) {
  return (
    <article className="grid grid-cols-[minmax(100px,125px)_minmax(0,1fr)_30px] items-start gap-3 px-2 py-4 transition-colors hover:bg-[#202020] sm:gap-[17px]">
      <div>
        <h2 className="text-[11px] font-semibold text-[#b6bc83]">{operation}</h2>
        <time className="mt-[5px] block text-[10px] text-[#777]">{date}</time>
      </div>
      <div className="min-w-0 text-[11px] leading-[1.55] text-[#bbb8b2]">
        <p className="line-clamp-2">
          <strong className="font-medium text-[#777]">Original</strong>
          <span> · {original}</span>
        </p>
        <p className="mt-[5px] line-clamp-2 text-[#8f8c86]">
          <strong className="font-medium text-[#777]">Result</strong>
          <span> · {result}</span>
        </p>
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label={`View ${operation} history details`}
        className="size-[30px] rounded-md text-[#92908b] hover:border hover:border-[#363636] hover:bg-[#2a2a2a] hover:text-foreground"
      >
        <ArrowUpRight size={14} />
      </Button>
    </article>
  );
}

function HistoryList() {
  return (
    <Card className="mt-5 gap-0 rounded-none border-x-0 border-b-0 border-t-[#303030] bg-transparent p-0 text-card-foreground shadow-none">
      <CardContent className="p-0">
        {historyItems.map((item, index) => (
          <div key={`${item.operation}-${item.date}`}>
            <HistoryEntry {...item} />
            {index < historyItems.length - 1 ? (
              <Separator className="bg-[#2c2c2c]" />
            ) : null}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default function HistoryPage() {
  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <PageHeader />
      <HistoryToolbar />
      <HistoryList />
      <HistoryDetailDialog open={false} />
    </div>
  );
}
