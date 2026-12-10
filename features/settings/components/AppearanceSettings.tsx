"use client";

import { useTheme } from "next-themes";
import SettingsFieldRow from "./SettingsFieldRow";
import SettingsSelect from "./SettingsSelect";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AppearanceSettings() {
  const { theme = "dark", setTheme } = useTheme();
  const selectedTheme = theme.charAt(0).toUpperCase() + theme.slice(1);

  return (
    <section className="w-full max-w-[690px]">
      <CardHeader className="gap-1 px-0 pb-0">
        <CardTitle className="text-[19px] font-semibold leading-normal">
          Appearance
        </CardTitle>
        <CardDescription className="text-[13px] text-muted-foreground">
          Make Lexora feel comfortable to work in.{" "}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pt-[6px]">
        <SettingsFieldRow
          id="theme"
          label="Theme"
          help="Choose your preferred appearance."
        >
          <SettingsSelect
            id="theme"
            value={selectedTheme}
            onValueChange={(value) => setTheme(value.toLowerCase())}
            options={["Dark", "Light", "System"]}
          />
        </SettingsFieldRow>
      </CardContent>
    </section>
  );
}
