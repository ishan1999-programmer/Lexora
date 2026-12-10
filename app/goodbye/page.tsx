import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Leaf, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function GoodbyePage() {
  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(167,173,120,0.12),transparent_55%)] px-5 py-10">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[120px]" />

      <Card className="relative w-full max-w-[480px] gap-0 rounded-2xl border-border bg-card/95 px-6 py-7 text-center shadow-[0_24px_80px_rgba(0,0,0,0.2)] backdrop-blur sm:px-9 sm:py-9">
        <CardHeader className="items-center gap-0 p-0">
          <div className="mb-5 flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary shadow-[0_0_30px_rgba(167,173,120,0.12)]">
            <div className="relative grid size-8 place-items-center">
              <Leaf className="size-8" strokeWidth={1.8} />
              <span className="absolute -right-1 -bottom-1 grid size-4 place-items-center rounded-full bg-primary text-primary-foreground ring-2 ring-card">
                <Check className="size-2.5" strokeWidth={3} />
              </span>
            </div>
          </div>
          <CardTitle className="font-heading text-[25px] font-bold tracking-tight text-foreground sm:text-[28px]">
            Your account has been deleted
          </CardTitle>
          <CardDescription className="mt-2 max-w-[360px] text-sm leading-relaxed text-muted-foreground">
            Your Lexora account and its saved documents and writing history have
            been permanently removed.
          </CardDescription>
        </CardHeader>

        <CardContent className="px-0 pt-6">
          <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/60 px-4 py-3.5 text-left">
            <ShieldCheck className="mt-0.5 size-[18px] shrink-0 text-primary" />
            <p className="text-[13px] leading-relaxed text-muted-foreground">
              You have been signed out. You can create a new account whenever
              you’re ready.
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex-col gap-4 p-0 pt-6">
          <Link href="/signin">
            <Button className="h-10 w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
              Return to sign in
            </Button>
          </Link>
          <p className="text-xs text-muted-foreground">
            Thank you for spending time with Lexora.
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
