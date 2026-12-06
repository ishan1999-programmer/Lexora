import { Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import HistoryDetailDialog from "@/components/features/history/HistoryDetailDialog";
import FilterSelect from "@/components/common/FilterSelect";
import HistoryEntry from "@/components/features/history/HistoryEntry";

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

export default function HistoryPage() {
  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <header className="mb-7">
        <p className="mb-2 text-[13px] text-muted-foreground">Your activity</p>
        <h1 className="mb-[7px] font-heading text-[30px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
          History
        </h1>
        <p className="text-[15px] text-muted-foreground">
          A record of the ideas you have worked through.
        </p>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-[33px] min-w-[220px] flex-1 items-center gap-[7px] rounded-md border border-[#343434] bg-[#202020] px-[9px] text-[#777] sm:flex-none">
          <Search size={14} />
          <Input
            aria-label="Search history"
            placeholder="Search history…"
            className="h-auto w-full rounded-none border-0 bg-transparent p-0 text-[13px] text-foreground shadow-none outline-none placeholder:text-[#777] focus-visible:ring-0 sm:w-[190px]"
          />
        </label>
        <FilterSelect
          label="Filter by operation"
          value="All operations"
          items={[
            "All operations",
            "Summarize",
            "Improve writing",
            "Change tone",
            "Generate email",
            "Translate",
          ]}
        />
      </div>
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
      <HistoryDetailDialog open={false} />
    </div>
  );
}
