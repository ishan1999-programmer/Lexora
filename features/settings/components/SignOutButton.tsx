"use client";
import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/authClient";
import { useRouter } from "next/navigation";

export default function SignOutButton() {
  const router = useRouter();

  async function handleLogout() {
    await authClient.signOut();
    router.push("/signin");
    router.refresh();
  }
  return (
    <Button
      id="sign-out"
      variant="outline"
      size="xs"
      className="h-[30px] rounded-md border-border bg-secondary px-[9px] text-[13px] text-foreground hover:bg-muted"
      onClick={handleLogout}
    >
      Sign out
    </Button>
  );
}
