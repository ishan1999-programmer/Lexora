import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Trash2 } from "lucide-react";
import Link from "next/link";

export default function GoodbyePage() {
  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,rgba(167,173,120,0.12),transparent_55%)] px-5 py-10">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 rounded-full bg-primary/[0.05] blur-[120px]" />

      <Card className="relative w-full max-w-[480px] gap-0 rounded-2xl border-border bg-card/95 px-6 py-7 text-center shadow-[0_24px_80px_rgba(0,0,0,0.2)] backdrop-blur sm:px-9 sm:py-9">
        <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 text-center sm:px-9 sm:pt-9">
          {/* Deletion success icon */}
          <div className="relative flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
            <Trash2 size={25} strokeWidth={1.8} />

            <div className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground">
              <Check size={12} strokeWidth={3} />
            </div>
          </div>

          <CardTitle className="font-heading text-[25px] font-bold tracking-tight text-foreground sm:text-[28px]">
            Account successfully deleted
          </CardTitle>

          <CardDescription className="mt-2 max-w-[360px] text-sm leading-relaxed text-muted-foreground">
            Your Lexora account, along with all your saved documents and writing
            history, has been permanently deleted.
          </CardDescription>
        </CardHeader>

        <CardFooter className="flex-col gap-4 p-0 pt-6">
          <Link href="/signin" className="w-full">
            <Button className="h-10 w-full rounded-lg bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
              Return to sign in
            </Button>
          </Link>

          <div className="space-y-1 pt-2">
            <p className="text-xs font-medium text-foreground">
              Thank you for being a part of Lexora.
            </p>
            <p className="text-xs text-muted-foreground">
              We're sorry to see you go! You're always welcome to join us again.
            </p>
          </div>
        </CardFooter>
      </Card>
    </main>
  );
}
