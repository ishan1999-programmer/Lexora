import {
  FileText,
  Languages,
  Mail,
  Sparkles,
  WandSparkles,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import WritingToolCard from "@/components/features/home/WritingToolCard";
import DocumentRow from "@/components/features/home/RecentDocumentRow";
import RecentActivityItem from "@/components/features/home/RecentActivityItem";
import Link from "next/link";
import NoRecentDocuments from "@/components/features/home/NoRecentDocuments";
import NoRecentHistory from "@/components/features/home/NoRecentHistory";
import dbConnect from "@/lib/mongodb";
import Document from "@/models/document.model";
import { getSession } from "@/lib/get-session";
import { connection } from "next/server";
import { formatDate } from "@/lib/format-date";
import History from "@/models/history.model";
import Greeting from "@/components/features/home/Greeting";

type Operation =
  | "summarize"
  | "improveWriting"
  | "changeTone"
  | "generateEmail"
  | "translate";

type OperationLabel =
  | "Summarize"
  | "Improve Writing"
  | "Change Tone"
  | "Generate Email"
  | "Translate";

const writingTools = [
  {
    title: "Summarize",
    description: "Get to the heart of long text, faster.",
    icon: FileText,
    operation: "summarize",
  },
  {
    title: "Improve writing",
    description: "Make your words clearer and more polished.",
    icon: WandSparkles,
    operation: "improveWriting",
  },
  {
    title: "Change tone",
    description: "Find the right voice for every message.",
    icon: Sparkles,
    operation: "changeTone",
  },
  {
    title: "Generate email",
    description: "Turn a few notes into a thoughtful email.",
    icon: Mail,
    operation: "generateEmail",
  },
  {
    title: "Translate",
    description: "Write naturally in another language.",
    icon: Languages,
    operation: "translate",
  },
];

const operationLabels: Record<Operation, OperationLabel> = {
  summarize: "Summarize",
  improveWriting: "Improve Writing",
  changeTone: "Change Tone",
  generateEmail: "Generate Email",
  translate: "Translate",
};

export default async function Home() {
  await connection();
  await dbConnect();
  const session = await getSession();
  const user = session?.user?.id || "";
  const fullname = session?.user?.name || "";
  const name = fullname.split(" ")[0];
  const documents = await Document.find({ user })
    .sort({ updatedAt: -1 })
    .limit(5)
    .lean();
  const activities = await History.find({ user })
    .sort({ createdAt: -1 })
    .limit(3)
    .lean();
  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <header className="mb-7 flex items-start justify-between gap-5 pb-[2px]">
        <div>
          <Greeting name={name} />
          <p className="text-[15px] text-muted-foreground">
            A quiet space to get your next thought into words.
          </p>
        </div>
        <Link href="/write">
          <Button
            size="sm"
            className="h-9 shrink-0 rounded-md border border-primary bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-[#b4ba88]"
          >
            <span className="text-lg leading-none">＋</span>
            New writing
          </Button>
        </Link>
      </header>
      <section className="mb-[33px]">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-heading text-[17px] font-semibold tracking-[-0.25px] text-foreground">
            What would you like to write?
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-[13px] sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {writingTools.map((tool) => (
            <Link href={`/write?tool=${tool.operation}`} key={tool.title}>
              <WritingToolCard
                title={tool.title}
                description={tool.description}
                icon={tool.icon}
              />
            </Link>
          ))}
        </div>
      </section>
      <div className="grid max-w-[1100px] grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(240px,0.8fr)]">
        <section className="min-w-0 rounded-xl border border-[#303030] bg-[#1d1d1d] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-[17px] font-semibold tracking-[-0.25px] text-foreground">
              Recent documents
            </h2>
            <Link href="/documents">
              <Button
                variant="link"
                size="xs"
                className="h-auto gap-1 p-0 text-[13px] text-[#b6bc83] no-underline hover:text-[#d0d59d] hover:no-underline"
              >
                View all <ArrowRight size={12} />
              </Button>
            </Link>
          </div>
          {documents.length === 0 ? (
            <NoRecentDocuments />
          ) : (
            <div>
              {documents.map((document) => (
                <div key={String(document._id)}>
                  <DocumentRow
                    title={document.title}
                    response={document.response}
                    date={formatDate(document.updatedAt)}
                  />
                  <Separator className="bg-[#292929]" />
                </div>
              ))}
            </div>
          )}
        </section>
        <section className="min-w-0 rounded-xl border border-[#303030] bg-[#1d1d1d] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-[17px] font-semibold tracking-[-0.25px] text-foreground">
              Recent activity
            </h2>
            <Link href="/history">
              <Button
                variant="link"
                size="xs"
                className="h-auto gap-1 p-0 text-[13px] text-[#b6bc83] no-underline hover:text-[#d0d59d] hover:no-underline"
              >
                View history <ArrowRight size={12} />
              </Button>
            </Link>
          </div>
          {activities.length === 0 ? (
            <NoRecentDocuments />
          ) : (
            <div className="relative px-0 py-1 before:absolute before:bottom-[18px] before:left-[6px] before:top-[24px] before:border-l before:border-[#343434]">
              {activities.map((activity) => (
                <RecentActivityItem
                  key={String(activity._id)}
                  operation={operationLabels[activity.operation]}
                  date={formatDate(activity.createdAt, "time")}
                  original={activity.original}
                  response={activity.response}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
