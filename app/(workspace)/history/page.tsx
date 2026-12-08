import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import HistoryDetailDialog from "@/components/features/history/HistoryDetailDialog";
import FilterSelect from "@/components/common/FilterSelect";
import HistoryEntry from "@/components/features/history/HistoryEntry";
import { Search } from "lucide-react";
import dbConnect from "@/lib/mongodb";
import { getSession } from "@/lib/get-session";
import { connection } from "next/server";
import { formatDate } from "@/lib/format-date";
import History from "@/models/history.model";
import NoHistory from "@/components/features/history/NoHistory";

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

const operationLabels: Record<Operation, OperationLabel> = {
  summarize: "Summarize",
  improveWriting: "Improve Writing",
  changeTone: "Change Tone",
  generateEmail: "Generate Email",
  translate: "Translate",
};

export default async function HistoryPage() {
  await connection();
  await dbConnect();
  const session = await getSession();
  const user = session?.user?.id;
  const history = await History.find({ user }).sort({ createdAt: -1 }).lean();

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
      {history.length === 0 ? (
        <NoHistory />
      ) : (
        <Card className="mt-5 gap-0 rounded-none border-x-0 border-b-0 border-t-[#303030] bg-transparent p-0 text-card-foreground shadow-none">
          <CardContent className="p-0">
            {history.map((item, index) => (
              <div key={String(item._id)}>
                <HistoryEntry
                  original={item.original}
                  response={item.response}
                  operation={operationLabels[item.operation]}
                  date={formatDate(item.createdAt, "time")}
                />
                {index < history.length - 1 ? (
                  <Separator className="bg-[#2c2c2c]" />
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      <HistoryDetailDialog open={false} />
    </div>
  );
}
