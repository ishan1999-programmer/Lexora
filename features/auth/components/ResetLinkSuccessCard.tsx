import { Button } from "@/components/ui/button";
import {
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ArrowLeft, MailCheck } from "lucide-react";
import Link from "next/link";

export default function ResetLinkSuccessCard() {
  return (
    <>
      <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 text-center sm:px-9 sm:pt-9">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
          <MailCheck size={26} strokeWidth={1.8} />
        </div>
        <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
          Check your email
        </CardTitle>
        <CardDescription className="max-w-[390px] text-sm leading-relaxed text-muted-foreground">
          If an account exists with the email address you entered, you’ll
          receive a password reset link shortly. Please check your inbox and
          spam folder.
        </CardDescription>
      </CardHeader>

      <CardFooter className="justify-center border-t border-border px-6 py-4 sm:px-7">
        <Button
          variant="link"
          className="h-auto gap-2 p-0 text-[13px] font-medium text-muted-foreground no-underline hover:text-foreground hover:no-underline"
          nativeButton={false}
          render={<Link href="/signin" />}
        >
          <ArrowLeft size={14} />
          Back to sign in
        </Button>
      </CardFooter>
    </>
  );
}
