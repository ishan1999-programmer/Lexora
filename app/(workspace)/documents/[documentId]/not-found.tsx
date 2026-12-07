import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DocumentNotFound() {
  return (
    <div className="w-full px-5 pb-[72px] pt-[27px] sm:px-8 lg:px-[42px]">
      <section className="mx-auto flex min-h-[calc(100svh-8rem)] w-full max-w-[760px] items-center justify-center">
        <Card className="w-full max-w-[480px] items-center gap-0 rounded-2xl border-[#34362b] bg-[#1d1e1b]/95 px-7 py-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.28)] sm:px-10 sm:py-10">
          <div className="mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <FileQuestion size={25} strokeWidth={1.8} />
          </div>
          <CardHeader className="w-full gap-2 p-0 text-center">
            <p className="text-[11px] font-medium uppercase tracking-[1.2px] text-[#a7ad78]">
              Document unavailable
            </p>
            <CardTitle className="font-heading text-2xl font-semibold tracking-tight text-foreground">
              We couldn’t find that document
            </CardTitle>
          </CardHeader>
          <CardContent className="px-0 pt-3">
            <Link
              href="/documents"
              className="mt-6 inline-flex h-9 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#b4ba88]"
            >
              <ArrowLeft size={15} />
              Back to documents
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
