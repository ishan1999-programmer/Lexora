import { Button } from "@/components/ui/button";
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CheckCircle2, MailCheck } from "lucide-react";

export default function VerificationSuccessDialog() {
  return (
    <>
      <DialogHeader className="items-center border-b border-border px-6 py-8 text-center">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
          <MailCheck size={22} strokeWidth={1.8} />
        </div>
        <DialogTitle className="text-lg font-semibold">
          Check your email
        </DialogTitle>
        <DialogDescription className="max-w-[330px] text-[13px] leading-relaxed">
          We sent you a verification link. Open it to confirm the deletion of
          your Lexora account.
        </DialogDescription>
      </DialogHeader>
      <div className="flex items-start gap-3 px-6 py-5 text-left">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Your account will remain active until you confirm the request using
          that link.
        </p>
      </div>
      <DialogFooter className="border-t border-border px-6 py-4">
        <DialogClose
          render={
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" />
          }
        >
          Got it
        </DialogClose>
      </DialogFooter>
    </>
  );
}
