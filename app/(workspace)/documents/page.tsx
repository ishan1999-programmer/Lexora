import { Grid2X2, List, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FilterSelect from "@/components/common/FilterSelect";
import DocumentCard from "@/components/features/documents/DocumentCard";
import dbConnect from "@/lib/mongodb";
import Document from "@/models/document.model";
import { getSession } from "@/lib/get-session";
import { connection } from "next/server";
import { formatDate } from "@/lib/format-date";
import NoDocuments from "@/components/features/documents/NoDocuments";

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

export default async function DocumentsPage() {
  await connection();
  await dbConnect();
  const session = await getSession();
  const user = session?.user?.id;
  const documents = await Document.find({ user })
    .sort({ updatedAt: -1 })
    .lean();
  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <header className="mb-7 flex items-start justify-between gap-5">
        <div>
          <p className="mb-2 text-[13px] text-muted-foreground">
            Your writing space
          </p>
          <h1 className="mb-[7px] font-heading text-[30px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
            My documents
          </h1>
          <p className="text-[15px] text-muted-foreground">
            Drafts and ideas you have saved along the way.
          </p>
        </div>
        <Button className="h-9 shrink-0 rounded-md border border-primary bg-primary px-3 text-sm font-semibold text-primary-foreground hover:bg-[#b4ba88]">
          <Plus size={14} />
          New document
        </Button>
      </header>
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-[33px] min-w-[220px] flex-1 items-center gap-[7px] rounded-md border border-[#343434] bg-[#202020] px-[9px] text-[#777] sm:flex-none">
          <Search size={14} />
          <Input
            aria-label="Search documents"
            placeholder="Search documents…"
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
        <FilterSelect
          label="Sort documents"
          value="Recently edited"
          items={["Recently edited", "Title A–Z"]}
        />
        <div className="flex h-[33px] items-center rounded-md border border-[#343434] bg-[#202020] p-0.5">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="Grid view"
            className="size-6 rounded-[4px] bg-[#35372c] text-[#e5e8d2] hover:bg-[#35372c]"
          >
            <Grid2X2 size={13} />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label="List view"
            className="size-6 rounded-[4px] text-[#898781] hover:bg-[#2a2a2a] hover:text-foreground"
          >
            <List size={14} />
          </Button>
        </div>
      </div>
      {documents.length === 0 ? (
        <NoDocuments />
      ) : (
        <section
          aria-label="Documents"
          className="mt-[17px] grid grid-cols-1 gap-[13px] sm:grid-cols-2 xl:grid-cols-3"
        >
          {documents.map((document) => (
            <DocumentCard
              key={String(document._id)}
              title={document.title}
              response={document.response}
              operation={operationLabels[document.operation]}
              date={formatDate(document.updatedAt)}
              id={String(document._id)}
            />
          ))}
        </section>
      )}
    </div>
  );
}
