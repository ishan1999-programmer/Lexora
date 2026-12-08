"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import HistoryDetailDialog from "@/components/features/history/HistoryDetailDialog";
import FilterSelect from "@/components/common/FilterSelect";
import HistoryEntry from "@/components/features/history/HistoryEntry";
import { Search } from "lucide-react";
import NoHistory from "@/components/features/history/NoHistory";
import { useState } from "react";

type Operation =
  | "summarize"
  | "improveWriting"
  | "changeTone"
  | "generateEmail"
  | "translate";

interface HistoryItem {
  id: string;
  title: string;
  operation: Operation;
  date: string;
  original: string;
  response: string;
}

export default function HistoryClient({ history }: { history: HistoryItem[] }) {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [dialogData, setDialogData] = useState<HistoryItem>({
    id: "",
    title: "",
    operation: "summarize",
    date: "",
    original: "",
    response: "",
  });
  return (
    <>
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
              <div key={String(item.id)}>
                <HistoryEntry
                  id={item.id}
                  title={item.title}
                  original={item.original}
                  response={item.response}
                  operation={item.operation}
                  date={item.date}
                  setIsDialogOpen={setIsDialogOpen}
                  setDialogData={setDialogData}
                />
                {index < history.length - 1 ? (
                  <Separator className="bg-[#2c2c2c]" />
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
      <HistoryDetailDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        dialogData={dialogData}
      />
    </>
  );
}
