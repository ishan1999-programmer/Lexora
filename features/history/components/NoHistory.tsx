import Link from "next/link";
import { ArrowRight, History } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NoHistory() {
  return (
    <section className="mt-5 flex min-h-[360px] flex-col items-center justify-center rounded-xl px-6 py-12 text-center sm:min-h-[420px]">
      <div className="mb-5 flex size-14 items-center justify-center rounded-2xl text-primary">
        <History size={24} strokeWidth={1.7} />
      </div>
      <h2 className="font-heading text-xl font-semibold tracking-[-0.35px] text-foreground sm:text-2xl">
        Your history starts here
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
        Use a writing tool and your past work will appear here, so you can revisit
        the ideas and drafts you have created.
      </p>
      <Link href="/write" className="mt-6 inline-flex">
        <Button className="h-10 min-w-[188px] justify-center gap-2 rounded-md bg-primary px-4 font-semibold leading-none text-primary-foreground hover:bg-primary/90">
          Try a writing tool
          <ArrowRight size={16} />
        </Button>
      </Link>
    </section>
  );
}
