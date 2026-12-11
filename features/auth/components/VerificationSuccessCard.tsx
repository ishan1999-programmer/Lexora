import Link from "next/link";
import {
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MailCheck } from "lucide-react";

export default function VerificationSuccessCard({ email }: { email: string }) {
  return (
    <>
      <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 text-center sm:px-9 sm:pt-9">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
          <MailCheck size={26} strokeWidth={1.8} />
        </div>

        <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
          Check your email
        </CardTitle>

        <CardDescription className="w-full max-w-none text-sm leading-relaxed text-muted-foreground">
          If you're creating a new account, a verification link will be sent to{" "}
          <span className="break-words font-medium text-primary">{email}</span>,
          if eligible. Please check your inbox and spam folder.
        </CardDescription>
      </CardHeader>

      <CardFooter className="flex-col justify-center gap-2 px-7 pb-8 pt-4">
        <p className="text-[13px] text-muted-foreground">
          Already have an account and verified your email?
        </p>
        <Link
          href="/signin"
          className="text-[13px] font-medium text-primary underline-offset-4 hover:text-primary/80 hover:underline"
        >
          Sign in to continue
        </Link>
      </CardFooter>
    </>
  );
}
