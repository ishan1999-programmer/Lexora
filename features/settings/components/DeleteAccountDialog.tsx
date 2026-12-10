"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  MailCheck,
} from "lucide-react";
import { authClient } from "@/lib/authClient";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";

export default function DeleteAccountDialog() {
  const [error, setError] = useState<string>("");
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isVerificationSent, setIsVerificationSent] = useState<boolean>(false);

  async function handleDeleteAccount() {
    setIsDeleting(true);
    try {
      const { error } = await authClient.deleteUser({
        callbackURL: "/goodbye",
      });

      if (error) {
        setError(error?.message || "Something went wrong. Please try again");
        return;
      }
      setIsVerificationSent(true);
    } catch (error) {
      setError("Something went wrong. Please try again");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            id="delete-account"
            variant="outline"
            size="xs"
            className="h-[30px] rounded-md border-destructive/40 bg-transparent px-[9px] text-[13px] text-destructive hover:bg-destructive/10 hover:text-destructive"
          />
        }
      >
        Delete account
      </DialogTrigger>
      <DialogContent className="gap-0 rounded-2xl border border-border bg-card p-0 text-foreground sm:max-w-[440px]">
        {isVerificationSent ? (
          <>
            <DialogHeader className="items-center border-b border-border px-6 py-8 text-center">
              <div className="mb-3 grid size-12 place-items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                <MailCheck size={22} />
              </div>
              <DialogTitle className="text-lg font-semibold">
                Check your email
              </DialogTitle>
              <DialogDescription className="max-w-[330px] text-[13px] leading-relaxed">
                We sent you a verification link. Open it to confirm the deletion
                of your Lexora account.
              </DialogDescription>
            </DialogHeader>
            <div className="flex items-start gap-3 px-6 py-5 text-left">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Your account will remain active until you confirm the request
                using that link.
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
        ) : (
          <>
            <DialogHeader className="border-b border-border px-6 py-5 pr-12">
              <div className="mb-3 grid size-10 place-items-center rounded-xl border border-destructive/20 bg-destructive/10 text-destructive">
                <AlertTriangle size={18} />
              </div>
              <DialogTitle className="text-lg font-semibold">
                Delete your account?
              </DialogTitle>
              <DialogDescription className="text-[13px] leading-relaxed">
                This will permanently remove your account and its saved
                documents and writing history. This action cannot be undone.
              </DialogDescription>
            </DialogHeader>

            {error && (
              <div
                className="flex items-center justify-center gap-2 px-6 pt-4 text-center text-[13px] text-destructive"
                role="alert"
              >
                <AlertCircle className="size-4 shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <DialogFooter className="px-6 py-4 sm:flex-row">
              <DialogClose
                render={
                  <Button
                    type="button"
                    variant="outline"
                    className="border-border bg-secondary text-foreground hover:bg-muted"
                    disabled={isDeleting}
                  />
                }
              >
                Keep my account
              </DialogClose>
              <Button
                type="button"
                variant="destructive"
                className="font-semibold"
                disabled={isDeleting}
                onClick={handleDeleteAccount}
              >
                {isDeleting && <Spinner />}
                Delete account
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
