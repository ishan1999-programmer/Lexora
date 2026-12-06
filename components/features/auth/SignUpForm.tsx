"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import React, { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { MailCheck } from "lucide-react";

interface User {
  fullname: string;
  email: string;
  password: string;
}

export default function SignUpForm() {
  const [userDetails, setUserDetails] = useState<User>({
    fullname: "",
    email: "",
    password: "",
  });
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [isVerificationSent, setIsVerificationSent] = useState<boolean>(false);

  function handleUserDetailsChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setUserDetails((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSignUp() {
    setError("");
    setIsSubmitting(true);
    try {
      const { error } = await authClient.signUp.email({
        name: userDetails.fullname,
        email: userDetails.email,
        password: userDetails.password,
        callbackURL: `${window.location.origin}/`,
      });
      if (error) {
        setError(error?.message || "Something went wrong. Please try again.");
        return;
      }
      setIsVerificationSent(true);
    } catch (error) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(
    () =>
      setUserDetails({
        fullname: "",
        email: "",
        password: "",
      }),
    [],
  );

  if (isVerificationSent) {
    return (
      <div className="relative left-1/2 w-[520px] max-w-[calc(100vw_-_2.5rem)] -translate-x-1/2">
        <Card className="gap-0 rounded-2xl border-[#34362b] bg-[#1d1e1b]/95 py-0 text-center shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur">
          <CardHeader className="flex flex-col items-center gap-3 px-7 pb-3 pt-8 text-center sm:px-9 sm:pt-9">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_28px_rgba(167,173,120,0.12)]">
              <MailCheck size={26} strokeWidth={1.8} />
            </div>

            <CardTitle className="font-heading text-2xl font-semibold tracking-tight">
              Check your email
            </CardTitle>

            <CardDescription className="w-full max-w-none text-sm leading-relaxed text-[#a3a298]">
              If you're creating a new account, a verification link will be sent
              to{" "}
              <span className="break-words font-medium text-[#d0d59d]">
                {userDetails.email}
              </span>
              , if eligible. Please check your inbox and spam folder.
            </CardDescription>
          </CardHeader>

          <CardFooter className="flex-col justify-center gap-2 px-7 pb-8 pt-4">
            <p className="text-[13px] text-[#99978f]">
              Already have an account and verified your email?
            </p>
            <Link
              href="/signin"
              className="text-[13px] font-medium text-[#c4cb8d] underline-offset-4 hover:text-[#d5dba0] hover:underline"
            >
              Sign in to continue
            </Link>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div>
      <Card className="gap-0 rounded-2xl border-[#34362b] bg-[#1d1e1b]/95 py-0 shadow-[0_24px_80px_rgba(0,0,0,0.32)] backdrop-blur">
        <CardHeader className="gap-1.5 px-6 pb-3 pt-5 sm:px-7 sm:pt-6">
          <CardTitle className="font-heading text-xl font-semibold tracking-tight">
            Create your account
          </CardTitle>
          <CardDescription className="text-[13px] leading-relaxed text-[#a3a298]">
            Your clearer, more confident writing starts here.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-6 sm:px-7">
          <Button
            type="button"
            variant="outline"
            className="h-10 w-full rounded-xl border-[#393a34] bg-[#242521] text-[13px] text-[#e2e1dc] hover:border-[#555944] hover:bg-[#2b2c26]"
            disabled={isSubmitting}
          >
            <span className="mr-1 font-semibold text-[#c6cb91]">G</span>
            Continue with Google
          </Button>
          <div className="flex items-center gap-3">
            <Separator className="flex-1 bg-[#34352f]" />
            <span className="text-[11px] text-[#77766f]">
              or sign up with email
            </span>
            <Separator className="flex-1 bg-[#34352f]" />
          </div>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="full-name" className="text-xs text-[#d4d2cb]">
                Full name
              </Label>
              <Input
                id="full-name"
                autoComplete="name"
                placeholder="Your name"
                className="h-10 rounded-xl border-[#393a34] bg-[#171815] px-3.5 text-[13px] placeholder:text-[#696961] focus-visible:border-primary/70 focus-visible:ring-primary/20"
                value={userDetails.fullname}
                name="fullname"
                onChange={handleUserDetailsChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="signup-email" className="text-xs text-[#d4d2cb]">
                Email address
              </Label>
              <Input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="h-10 rounded-xl border-[#393a34] bg-[#171815] px-3.5 text-[13px] placeholder:text-[#696961] focus-visible:border-primary/70 focus-visible:ring-primary/20"
                value={userDetails.email}
                name="email"
                onChange={handleUserDetailsChange}
                disabled={isSubmitting}
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="signup-password"
                className="text-xs text-[#d4d2cb]"
              >
                Password
              </Label>
              <Input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                placeholder="Create a password"
                className="h-10 rounded-xl border-[#393a34] bg-[#171815] px-3.5 text-[13px] placeholder:text-[#696961] focus-visible:border-primary/70 focus-visible:ring-primary/20"
                value={userDetails.password}
                name="password"
                onChange={handleUserDetailsChange}
                disabled={isSubmitting}
              />
            </div>
          </div>
          <Button
            type="button"
            className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground shadow-[0_5px_20px_rgba(167,173,120,0.12)] hover:bg-[#b4ba88]"
            disabled={isSubmitting}
            onClick={handleSignUp}
          >
            {isSubmitting && <Spinner data-icon="inline-start" />}
            Create account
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
        <CardFooter className="justify-center px-6 pb-5 pt-3 sm:px-7 sm:pb-6">
          <p className="text-[13px] text-[#99978f]">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="font-medium text-[#c4cb8d] underline-offset-4 hover:text-[#d5dba0] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardFooter>
      </Card>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-[#696961]">
        By creating an account, you agree to our{" "}
        <span className="text-[#969591]">Terms of Service</span> and{" "}
        <span className="text-[#969591]">Privacy Policy</span>.
      </p>
    </div>
  );
}
