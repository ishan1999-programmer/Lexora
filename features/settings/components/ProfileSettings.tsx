"use client";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SettingsFieldRow from "./SettingsFieldRow";
import { useState } from "react";
import { authClient } from "@/lib/authClient";
import { toast } from "sonner";
export default function ProfileSettings({
  currentName,

}: {
  currentName: string;
}) {
  const [updatedName, setUpdatedName] = useState<string>(currentName);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isProfileSaved, setIsProfileSaved] = useState<boolean>(true);

  async function handleSubmit() {
    setIsSubmitting(true);
    try {
      const { error } = await authClient.updateUser({
        name: updatedName,
      });

      if (error) {
        throw error;
      }
      setIsProfileSaved(true);
      toast.success("Profile updated", { position: "top-center" });
    } catch (error) {
      toast.error("Something went wrong", { position: "top-center" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="w-full max-w-[690px]">
      <CardHeader className="gap-1 px-0 pb-0">
        <CardTitle className="text-[19px] font-semibold leading-normal">
          Profile
        </CardTitle>
        <CardDescription className="text-[13px] text-muted-foreground">
          How you appear in your workspace.{" "}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pt-[6px]">
        <SettingsFieldRow
          id="profile-name"
          label="Name"
          help="Shown on your account and workspace."
        >
          <Input
            id="profile-name"
            className="h-[35px] rounded-[5px] border-border bg-card px-[10px] text-[13px] shadow-none focus-visible:ring-0"
            value={updatedName}
            onChange={(e) => {
              setUpdatedName(e.target.value);
              setIsProfileSaved(false);
            }}
          />
        </SettingsFieldRow>
      </CardContent>
      <div className="mt-[18px] flex justify-end">
        <Button
          className="h-8 rounded-md border border-primary bg-primary px-[10px] text-[13px] font-semibold text-primary-foreground hover:bg-primary/90"
          disabled={isSubmitting || isProfileSaved || !updatedName}
          onClick={handleSubmit}
        >
          {isSubmitting && <Spinner data-icon="inline-start" />}
          {isProfileSaved ? (
            <>
              <Check data-icon="inline-start" />
              Saved
            </>
          ) : (
            "Save changes"
          )}
        </Button>
      </div>
    </section>
  );
}
