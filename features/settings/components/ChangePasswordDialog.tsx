"use client";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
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
import { KeyRound } from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/authClient";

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

export default function ChangePasswordDialog() {
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [updatedPassword, setUpdatedPassword] = useState<string>("");
  const [confirmedPassword, setConfirmedPassword] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  async function handleSubmit() {
    setError("");
    const error = getCurrentPasswordError(updatedPassword);
    if (error) {
      setError(error);
      return;
    }
    if (updatedPassword !== confirmedPassword) {
      setError("Passwords do not match");
      return;
    }
    setIsSubmitting(true);
    try {
      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword: updatedPassword,
        revokeOtherSessions: true,
      });

      if (error) {
        setError(error?.message || "Something went wrong");
        return;
      }
      toast.success("Password updated successfully", {
        position: "top-center",
      });
    } catch (error) {
      setError("Something went wrong");
    } finally {
      setCurrentPassword("");
      setUpdatedPassword("");
      setConfirmedPassword("");
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            id="password"
            variant="outline"
            size="xs"
            className="h-[30px] rounded-md border-border bg-secondary px-[9px] text-[13px] text-foreground hover:bg-muted"
          />
        }
      >
        Change password
      </DialogTrigger>
      <DialogContent className="gap-0 rounded-2xl border border-border bg-card p-0 text-foreground sm:max-w-[440px]">
        <DialogHeader className="border-b border-border px-6 py-5 pr-12">
          <div className="mb-3 grid size-10 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
            <KeyRound size={18} />
          </div>
          <DialogTitle className="text-lg font-semibold">
            Change password
          </DialogTitle>
          <DialogDescription className="text-[13px] leading-relaxed">
            Choose a new password for your Lexora account.
          </DialogDescription>
        </DialogHeader>

        <form>
          <div className="space-y-4 px-6 py-5">
            <div className="space-y-2">
              <Label htmlFor="current-password" className="text-[13px]">
                Current password
              </Label>
              <Input
                id="current-password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your current password"
                className="h-10 rounded-lg border-input bg-background text-sm"
                value={currentPassword}
                disabled={isSubmitting}
                onChange={(event) => {
                  setCurrentPassword(event.target.value);
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password" className="text-[13px]">
                New password
              </Label>
              <Input
                id="new-password"
                type="password"
                autoComplete="new-password"
                placeholder="Enter a new password"
                className="h-10 rounded-lg border-input bg-background text-sm"
                disabled={isSubmitting}
                value={updatedPassword}
                onChange={(e) => {
                  setUpdatedPassword(e.target.value);
                }}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password" className="text-[13px]">
                Confirm new password
              </Label>
              <Input
                id="confirm-password"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                placeholder="Re-enter your new password"
                className="h-10 rounded-lg border-input bg-background text-sm"
                disabled={isSubmitting}
                value={confirmedPassword}
                onChange={(e) => {
                  setConfirmedPassword(e.target.value);
                }}
              />
            </div>
            {error && (
              <p className="text-xs text-destructive text-center" role="alert">
                {error}
              </p>
            )}
          </div>

          <DialogFooter className="border-t border-border px-6 py-4 sm:flex-row">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  className="border-border bg-secondary text-foreground hover:bg-muted"
                  disabled={isSubmitting}
                />
              }
            >
              Cancel
            </DialogClose>
            <Button
              type="button"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handleSubmit}
              disabled={
                isSubmitting ||
                !currentPassword ||
                !updatedPassword ||
                !confirmedPassword
              }
            >
              {isSubmitting && <Spinner data-icon="inline-start" />}
              Update
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
