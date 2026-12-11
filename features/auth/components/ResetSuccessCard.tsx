import { Button } from "@/components/ui/button";
import {
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function ResetSuccessCard() {
  return (
    <>
      <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 sm:px-9 sm:pt-9">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
          <CheckCircle2 size={26} strokeWidth={1.8} />
        </div>
        <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
          Password reset complete
        </CardTitle>
        <CardDescription className="max-w-[360px] text-sm leading-relaxed text-muted-foreground text-center">
          Your password has been updated. Sign in with your new password to
          continue using Lexora.
        </CardDescription>
      </CardHeader>
      <CardFooter className="justify-center border-t border-border px-6 py-4 sm:px-7">
        <Button
          className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
          nativeButton={false}
          render={<Link href="/signin" />}
        >
          Go to sign in
        </Button>
      </CardFooter>
    </>
  );
}
