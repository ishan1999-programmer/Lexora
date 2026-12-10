import { Spinner } from "@/components/ui/spinner";

export default function SessionLoading() {
  return (
    <div className="flex min-h-[calc(100svh-2rem)] flex-col items-center justify-center gap-3 px-6 text-center">
      <div className="flex size-11 items-center justify-center rounded-xl border border-primary/20 bg-primary/10">
        <Spinner
          className="size-5 text-primary"
          aria-label="Checking your session"
        />
      </div>
      <p className="text-sm text-muted-foreground">Checking your session…</p>
    </div>
  );
}
