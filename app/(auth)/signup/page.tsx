import Link from "next/link";
import { Leaf } from "lucide-react";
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
import { Separator } from "@/components/ui/separator";

export default function SignUpPage() {
  return (
    <main className="relative flex min-h-[calc(100svh-3rem)] w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_-2rem,rgba(167,173,120,0.12),transparent_55%)] px-5 py-4 sm:px-8 sm:py-5">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 rounded-full bg-[#a7ad78]/[0.045] blur-[120px]" />

      <div className="relative w-full max-w-[440px]">
        <div className="mb-5 flex flex-col items-center text-center">
          <Link
            href="/"
            aria-label="Lexora home"
            className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_28px_rgba(167,173,120,0.22)]"
          >
            <Leaf size={24} strokeWidth={2.3} />
          </Link>
          <h1 className="font-heading text-[27px] font-bold tracking-tight text-foreground">
            Lexora
          </h1>
          <p className="text-sm font-medium text-[#d0d59d]">
            Write Better. Express Smarter.
          </p>
        </div>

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
                <Label
                  htmlFor="full-name"
                  className="text-xs text-[#d4d2cb]"
                >
                  Full name
                </Label>
                <Input
                  id="full-name"
                  autoComplete="name"
                  placeholder="Your name"
                  className="h-10 rounded-xl border-[#393a34] bg-[#171815] px-3.5 text-[13px] placeholder:text-[#696961] focus-visible:border-primary/70 focus-visible:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="signup-email"
                  className="text-xs text-[#d4d2cb]"
                >
                  Email address
                </Label>
                <Input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="h-10 rounded-xl border-[#393a34] bg-[#171815] px-3.5 text-[13px] placeholder:text-[#696961] focus-visible:border-primary/70 focus-visible:ring-primary/20"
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
                />
              </div>
            </div>

            <Button
              type="button"
              className="h-10 w-full rounded-xl bg-primary text-[13px] font-semibold text-primary-foreground shadow-[0_5px_20px_rgba(167,173,120,0.12)] hover:bg-[#b4ba88]"
            >
              Create account
            </Button>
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
    </main>
  );
}
