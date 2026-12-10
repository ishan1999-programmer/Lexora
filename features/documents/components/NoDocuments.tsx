import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NoDocuments() {
  return (
    <section className="mt-[17px] flex min-h-[360px] flex-col items-center justify-center rounded-xl px-6 py-12 text-center sm:min-h-[420px]">
      <div className="mb-5 flex size-14 items-center justify-center rounded-2xl text-primary">
        <FileText size={24} strokeWidth={1.7} />
      </div>
      <h2 className="font-heading text-xl font-semibold tracking-[-0.35px] text-foreground sm:text-2xl">
        No documents yet
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        Save a piece of writing you create, and it will be ready for you here
        whenever you need it.
      </p>
      <Link href="/write" className="mt-6 inline-flex">
        <Button className="h-10 min-w-[158px] justify-center gap-2 rounded-md bg-primary px-4 font-semibold leading-none text-primary-foreground hover:bg-primary/90">
          <Plus size={16} />
          Start writing
        </Button>
      </Link>
    </section>
  );
}
