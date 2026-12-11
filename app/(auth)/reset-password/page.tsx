"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/authClient";
import { ArrowLeft, CheckCircle2, KeyRound, Leaf } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Spinner } from "@/components/ui/spinner";

function getCurrentPasswordError(value: string) {
  if (value.length < 8) return "Password must be at least 8 characters.";
  if (value.length > 128) return "Password must be 128 characters or fewer.";
  if (!/[A-Z]/.test(value))
    return "Password must include at least one uppercase letter.";
  if (!/[a-z]/.test(value))
    return "Password must include at least one lowercase letter.";
  if (!/[0-9]/.test(value)) return "Password must include at least one number.";
  return "";
}

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmedPassword, setConfirmedPassword] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isResetSuccess, setIsResetSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  async function handleSubmit() {
    setError("");
    const error = getCurrentPasswordError(newPassword);
    if (error) {
      setError(error);
      return;
    }
    if (newPassword !== confirmedPassword) {
      setError("Passwords do not match");
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await authClient.resetPassword({
        newPassword,
        token,
      });
      if (error) {
        throw error;
      }
      setIsResetSuccess(true);
    } catch (error) {
      setError("Something went wrong. Please try again");
    } finally {
      setIsSubmitting(false);
      setNewPassword("");
      setConfirmedPassword("");
    }
  }

  return (
    <main className="relative flex min-h-[calc(100svh-3rem)] w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_-2rem,rgba(167,173,120,0.12),transparent_55%)] px-5 py-8 sm:px-8">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 rounded-full bg-primary/[0.045] blur-[120px]" />

      <div className="relative w-full max-w-[440px]">
        <header className="mb-6 flex flex-col items-center text-center">
          <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_28px_rgba(167,173,120,0.22)]">
            <Leaf size={24} strokeWidth={2.3} />
          </div>
          <h1 className="font-heading text-[27px] font-bold tracking-tight text-foreground">
            Lexora
          </h1>
          <p className="text-sm font-medium text-primary">
            Write Better. Express Smarter.
          </p>
        </header>

        <Card className="gap-0 rounded-2xl border-border bg-card/95 py-0 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur">
          {isResetSuccess ? (
            <>
              <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 sm:px-9 sm:pt-9">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
                  <CheckCircle2 size={26} strokeWidth={1.8} />
                </div>
                <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
                  Password reset complete
                </CardTitle>
                <CardDescription className="max-w-[360px] text-sm leading-relaxed text-muted-foreground text-center">
                  Your password has been updated. Sign in with your new password
                  to continue using Lexora.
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
          ) : (
            <>
              <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 text-center sm:px-9 sm:pt-9">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
                  <KeyRound size={19} strokeWidth={1.8} />
                </div>
                <CardTitle className="font-heading text-xl font-semibold tracking-tight">
                  Set a new password
                </CardTitle>
                <CardDescription className="text-[13px] leading-relaxed text-muted-foreground">
                  Choose a new password for your Lexora account.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 px-6 pb-6 sm:px-7 sm:pb-7">
                <div className="space-y-2">
                  <Label htmlFor="new-password" className="text-[13px]">
                    New password
                  </Label>
                  <Input
                    id="new-password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Enter a new password"
                    className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirm-password" className="text-[13px]">
                    Confirm new password
                  </Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Re-enter your new password"
                    className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
                    value={confirmedPassword}
                    onChange={(e) => setConfirmedPassword(e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>

                <p className="text-[11px] leading-relaxed text-muted-foreground">
                  Use 8–128 characters with at least one uppercase letter, one
                  lowercase letter, and one number.
                </p>

                <Button
                  className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
                  disabled={isSubmitting || !newPassword || !confirmedPassword}
                  onClick={handleSubmit}
                >
                  {isSubmitting && <Spinner />}
                  Reset password
                </Button>
                {error && (
                  <p
                    role="alert"
                    className="text-center text-[12px] leading-relaxed text-destructive"
                  >
                    {error}
                  </p>
                )}
              </CardContent>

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
          )}
        </Card>
      </div>
    </main>
  );
}
