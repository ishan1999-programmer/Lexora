import {
  FileText,
  Grid2X2,
  List,
  MoreHorizontal,
  Plus,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FilterSelect from "@/components/common/FilterSelect";
import DocumentCard from "@/components/features/documents/DocumentCard";

const documents = [
  {
    title: "Q3 product launch announcement",
    preview:
      "We’re excited to share what the team has been building this quarter. The new experience makes it easier to find your focus and get started.",
    date: "Today",
    operation: "Improve writing",
  },
  {
    title: "Notes for the design review",
    preview:
      "A few thoughts on the latest onboarding flow and areas to explore with the team before our next review.",
    date: "Yesterday",
    operation: "Summarize",
  },
  {
    title: "A thank-you to the team",
    preview:
      "I wanted to take a moment to recognize the care behind this work. Your thoughtful collaboration made a real difference.",
    date: "Nov 27",
    operation: "Change tone",
  },
  {
    title: "Customer interview summary",
    preview:
      "The conversations surfaced three recurring themes around setup, collaboration, and keeping track of project decisions.",
    date: "Nov 25",
    operation: "Summarize",
  },
  {
    title: "Introduction to Jordan Lee",
    preview:
      "It was great meeting you at the design meetup. I enjoyed hearing about your onboarding work and would love to continue the conversation.",
    date: "Nov 22",
    operation: "Generate email",
  },
  {
    title: "A note for our Spanish customers",
    preview:
      "Thank you for making the time to meet with us. I enjoyed hearing about your team and will send a short recap by the end of the week.",
    date: "Nov 20",
    operation: "Translate",
  },
];

export default function DocumentsPage() {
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
      <section
        aria-label="Documents"
        className="mt-[17px] grid grid-cols-1 gap-[13px] sm:grid-cols-2 xl:grid-cols-3"
      >
        {documents.map((document) => (
          <DocumentCard key={document.title} {...document} />
        ))}
      </section>
    </div>
  );
}
