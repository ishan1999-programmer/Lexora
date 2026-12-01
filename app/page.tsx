import {
  FileText,
  Languages,
  Mail,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import dayjs from "dayjs";
import WritingToolCard from "@/components/common/WritingToolCard";
import DocumentRow from "@/components/common/RecentDocumentRow";
import RecentActivityItem from "@/components/common/RecentActivityItem";
import SectionHeading from "@/components/common/SectionHeading";

const writingTools = [
  {
    title: "Summarize",
    description: "Get to the heart of long text, faster.",
    icon: FileText,
  },
  {
    title: "Improve writing",
    description: "Make your words clearer and more polished.",
    icon: WandSparkles,
  },
  {
    title: "Change tone",
    description: "Find the right voice for every message.",
    icon: Sparkles,
  },
  {
    title: "Generate email",
    description: "Turn a few notes into a thoughtful email.",
    icon: Mail,
  },
  {
    title: "Translate",
    description: "Write naturally in another language.",
    icon: Languages,
  },
];

const documents = [
  {
    title: "Q3 product launch announcement",
    preview:
      "We’re excited to share what the team has been building this quarter…",
    date: "Today",
  },
  {
    title: "Notes for the design review",
    preview:
      "A few thoughts on the latest onboarding flow and areas to explore…",
    date: "Yesterday",
  },
  {
    title: "A thank-you to the team",
    preview:
      "I wanted to take a moment to recognize the care behind this work…",
    date: "Nov 27",
  },
  {
    title: "Customer interview summary",
    preview: "The conversations surfaced three recurring themes around…",
    date: "Nov 25",
  },
];

const activities = [
  {
    operation: "Improved writing",
    detail: "Updated a draft",
    date: "Today, 10:42 AM",
  },
  {
    operation: "Generated email",
    detail: "Created a new result",
    date: "Yesterday, 4:18 PM",
  },
  {
    operation: "Summarized text",
    detail: "Created a new result",
    date: "Nov 27, 11:06 AM",
  },
];

export default function Home() {
  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <header className="mb-7 flex items-start justify-between gap-5 pb-[2px]">
        <div>
          <p className="mb-2 text-[11px] tracking-[0.2px] text-muted-foreground">
            {/* {dayjs().format("dddd, MMMM D")} */}
          </p>
          <h1 className="mb-[7px] font-heading text-[27px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
            Good morning, Sam
          </h1>
          <p className="text-[13px] text-muted-foreground">
            A quiet space to get your next thought into words.
          </p>
        </div>
        <Button
          size="sm"
          className="h-9 shrink-0 rounded-md border border-primary bg-primary px-3 text-xs font-semibold text-primary-foreground hover:bg-[#b4ba88]"
        >
          <span className="text-base leading-none">＋</span>
          New writing
        </Button>
      </header>
      <section className="mb-[33px]">
        <SectionHeading title="What would you like to write?" />
        <div className="grid grid-cols-1 gap-[13px] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {writingTools.map((tool) => (
            <WritingToolCard
              key={tool.title}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
            />
          ))}
        </div>
      </section>
      <div className="grid grid-cols-1 gap-9 lg:grid-cols-[minmax(0,1.55fr)_minmax(240px,0.8fr)]">
        <section>
          <SectionHeading title="Recent documents" link="View all" />
          <div>
            {documents.map((document) => (
              <div key={document.title}>
                <DocumentRow {...document} />
                <Separator className="bg-[#292929]" />
              </div>
            ))}
          </div>
        </section>
        <section>
          <SectionHeading title="Recent activity" link="View history" />
          <div className="relative px-0 py-1 before:absolute before:bottom-[18px] before:left-[6px] before:top-[24px] before:border-l before:border-[#343434]">
            {activities.map((activity) => (
              <RecentActivityItem
                key={`${activity.operation}-${activity.date}`}
                {...activity}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
