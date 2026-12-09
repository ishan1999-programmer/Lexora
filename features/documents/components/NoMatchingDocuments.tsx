import { SearchX } from "lucide-react";

export default function NoMatchingDocuments() {
  return (
    <section className="mt-5 flex min-h-[360px] flex-col items-center justify-center rounded-xl px-6 py-12 text-center sm:min-h-[420px]">
      <div className="mb-5 flex size-14 items-center justify-center rounded-2xl text-primary">
        <SearchX size={19} strokeWidth={1.8} />
      </div>
      <h2 className="font-heading text-xl font-semibold tracking-[-0.35px] text-foreground sm:text-2xl">
        No documents found
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        Try changing your search or operation filter.
      </p>
    </section>
  );
}
