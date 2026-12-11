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
import { Spinner } from "@/components/ui/spinner";
import { authClient } from "@/lib/authClient";
import { ArrowLeft, CheckCircle2, Leaf, Mail, MailCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isResetLinkSent, setIsResetLinkSent] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function handleSubmit() {
    setError("");
    setIsSubmitting(true);
    try {
      const { error } = await authClient.requestPasswordReset({
        email,
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        throw error;
      }
      setIsResetLinkSent(true);
    } catch (error) {
      setError("Something went wrong. Please try again");
    } finally {
      setIsSubmitting(false);
      setEmail("");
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
          {isResetLinkSent ? (
            <>
              <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 text-center sm:px-9 sm:pt-9">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
                  <MailCheck size={26} strokeWidth={1.8} />
                </div>
                <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
                  Check your email
                </CardTitle>
                <CardDescription className="max-w-[390px] text-sm leading-relaxed text-muted-foreground">
                  If an account exists with the email address you entered,
                  you’ll receive a password reset link shortly. Please check
                  your inbox and spam folder.
                </CardDescription>
              </CardHeader>

              <CardContent className="px-7 pb-6 pt-3 sm:px-9">
                <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/60 px-4 py-3.5 text-left">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                  <p className="text-[13px] leading-relaxed text-muted-foreground">
                    Once you receive the email, follow its link to choose a new
                    password.
                  </p>
                </div>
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
          ) : (
            <>
              <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 text-center sm:px-9 sm:pt-9">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
                  <Mail size={19} strokeWidth={1.8} />
                </div>
                <CardTitle className="font-heading text-xl font-semibold tracking-tight">
                  Forgot your password?
                </CardTitle>
                <CardDescription className="text-[13px] leading-relaxed text-muted-foreground">
                  Enter the email address linked to your account and we’ll send
                  you a password reset link.
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 px-6 pb-6 sm:px-7 sm:pb-7">
                <div className="space-y-2">
                  <Label
                    htmlFor="forgot-password-email"
                    className="text-[13px]"
                  >
                    Email address
                  </Label>
                  <Input
                    id="forgot-password-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="h-10 rounded-xl border-border bg-background px-3.5 text-[13px] placeholder:text-muted-foreground focus-visible:border-primary/70 focus-visible:ring-primary/20"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isSubmitting}
                  />
                </div>

                <Button
                  className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                >
                  {isSubmitting && <Spinner />}
                  Send reset link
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
                  disabled={isSubmitting}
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
