import SignUpForm from "@/features/auth/components/SignUpForm";
import { Leaf } from "lucide-react";

export default function SignUpPage() {
  return (
    <main className="relative flex min-h-[calc(100svh-3rem)] w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_-2rem,rgba(167,173,120,0.12),transparent_55%)] px-5 py-4 sm:px-8 sm:py-5">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[420px] -translate-x-1/2 rounded-full bg-[#a7ad78]/[0.045] blur-[120px]" />

      <div className="relative w-full max-w-[440px]">
        <div className="mb-5 flex flex-col items-center text-center">
          <div
            aria-label="Lexora home"
            className="mb-2 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_28px_rgba(167,173,120,0.22)]"
          >
            <Leaf size={24} strokeWidth={2.3} />
          </div>
          <h1 className="font-heading text-[27px] font-bold tracking-tight text-foreground">
            Lexora
          </h1>
          <p className="text-sm font-medium text-[#d0d59d]">
            Write Better. Express Smarter.
          </p>
        </div>
        <SignUpForm />
      </div>
    </main>
  );
}
