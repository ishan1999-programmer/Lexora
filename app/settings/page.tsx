import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

function PageHeader() {
  return (
    <header className="mb-7">
      <p className="mb-2 text-[11px] text-muted-foreground">Preferences</p>
      <h1 className="mb-[7px] font-heading text-[27px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
        Settings
      </h1>
      <p className="text-[13px] text-muted-foreground">
        Make your workspace feel like yours.
      </p>
    </header>
  );
}

function FieldRow({
  id,
  label,
  help,
  children,
}: {
  id: string;
  label: string;
  help: string;
  children: ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-2 border-b border-[#2c2c2c] py-[17px] sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-[18px]">
      <div>
        <Label htmlFor={id} className="text-[11px] font-semibold text-foreground">
          {label}
        </Label>
        <p className="mt-1 text-[11px] leading-[1.45] text-[#85827c]">{help}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}

function SettingsSelect({
  id,
  value,
  options,
}: {
  id: string;
  value: string;
  options: string[];
}) {
  return (
    <Select defaultValue={value}>
      <SelectTrigger
        id={id}
        className="h-9 w-full rounded-md border-[#3a3a3a] bg-[#202020] px-[10px] text-[11px] text-[#d4d2cd] shadow-none"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="border-[#393939] bg-[#252525] text-[#d3d1cc]">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-xs">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function SettingsPanel({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="w-full max-w-[690px]">
      <CardHeader className="gap-1 px-0 pb-0">
        <CardTitle className="text-[17px] font-semibold leading-normal">
          {title}
        </CardTitle>
        <CardDescription className="text-[11px] text-muted-foreground">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pt-[6px]">{children}</CardContent>
      <div className="mt-[18px] flex justify-end">
        <Button className="h-8 rounded-md border border-primary bg-primary px-[10px] text-[11px] font-semibold text-primary-foreground hover:bg-[#b4ba88]">
          Save changes
        </Button>
      </div>
    </section>
  );
}

function ProfileSettings() {
  return (
    <SettingsPanel
      title="Profile"
      description="How you appear in your workspace."
    >
      <FieldRow
        id="profile-name"
        label="Name"
        help="Shown on your account and workspace."
      >
        <Input
          id="profile-name"
          defaultValue="Sam Taylor"
          className="h-[35px] rounded-[5px] border-[#3a3a3a] bg-[#202020] px-[10px] text-[11px] shadow-none focus-visible:ring-0"
        />
      </FieldRow>
      <FieldRow
        id="profile-email"
        label="Email address"
        help="Used for account messages."
      >
        <Input
          id="profile-email"
          type="email"
          defaultValue="sam.taylor@example.com"
          className="h-[35px] rounded-[5px] border-[#3a3a3a] bg-[#202020] px-[10px] text-[11px] shadow-none focus-visible:ring-0"
        />
      </FieldRow>
      <FieldRow
        id="profile-photo"
        label="Profile photo"
        help="A simple initial avatar is used in this prototype."
      >
        <Button
          id="profile-photo"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[11px] text-[#deddd8] hover:bg-[#303030]"
        >
          Change photo
        </Button>
      </FieldRow>
    </SettingsPanel>
  );
}

function AppearanceSettings() {
  return (
    <SettingsPanel
      title="Appearance"
      description="Make WriteAI feel comfortable to work in."
    >
      <FieldRow id="theme" label="Theme" help="Choose your preferred appearance.">
        <SettingsSelect
          id="theme"
          value="Dark"
          options={["Dark", "Light", "System"]}
        />
      </FieldRow>
      <FieldRow
        id="reduce-motion"
        label="Reduce motion"
        help="Limit interface transitions."
      >
        <Switch id="reduce-motion" aria-label="Reduce motion" />
      </FieldRow>
      <FieldRow
        id="compact-density"
        label="Compact density"
        help="Show more items in lists."
      >
        <Switch id="compact-density" aria-label="Compact density" />
      </FieldRow>
    </SettingsPanel>
  );
}

function WritingPreferences() {
  return (
    <SettingsPanel
      title="Writing preferences"
      description="Set a helpful starting point for new results."
    >
      <FieldRow
        id="default-tone"
        label="Default tone"
        help="Applied when a tone is not specified."
      >
        <SettingsSelect
          id="default-tone"
          value="Professional"
          options={["Professional", "Friendly", "Confident", "Academic"]}
        />
      </FieldRow>
      <FieldRow
        id="preferred-language"
        label="Preferred language"
        help="Language for generated results."
      >
        <SettingsSelect
          id="preferred-language"
          value="English (US)"
          options={["English (US)", "English (UK)", "Spanish"]}
        />
      </FieldRow>
      <FieldRow
        id="writing-style"
        label="Writing style"
        help="Keep your drafts close to your voice."
      >
        <SettingsSelect
          id="writing-style"
          value="Clear and concise"
          options={[
            "Clear and concise",
            "Detailed",
            "Warm and conversational",
          ]}
        />
      </FieldRow>
    </SettingsPanel>
  );
}

function AccountSettings() {
  return (
    <SettingsPanel title="Account" description="Manage sign-in and account actions.">
      <FieldRow id="password" label="Password" help="Last updated recently.">
        <Button
          id="password"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[11px] text-[#deddd8] hover:bg-[#303030]"
        >
          Change password
        </Button>
      </FieldRow>
      <FieldRow id="sign-out" label="Sign out" help="End your current session.">
        <Button
          id="sign-out"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[11px] text-[#deddd8] hover:bg-[#303030]"
        >
          Sign out
        </Button>
      </FieldRow>
      <FieldRow
        id="delete-account"
        label="Delete account"
        help="Remove your account and associated data."
      >
        <Button
          id="delete-account"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#493737] bg-transparent px-[9px] text-[11px] text-[#dc9b9b] hover:bg-[#2b2020] hover:text-[#e5aaaa]"
        >
          Delete account
        </Button>
      </FieldRow>
    </SettingsPanel>
  );
}

function SettingsTabs() {
  return (
    <Tabs
      defaultValue="Profile"
      orientation="vertical"
      className="grid grid-cols-1 items-start gap-7 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-11"
    >
      <TabsList
        variant="line"
        className="flex h-auto w-full flex-row items-center justify-start gap-1 overflow-x-auto rounded-none border-b border-[#303030] bg-transparent p-0 pb-2 sm:flex-col sm:items-stretch sm:border-b-0 sm:border-r sm:pb-0 sm:pr-[14px]"
      >
        <TabsTrigger
          value="Profile"
          className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-xs text-[#a09d97] data-active:bg-[#2e3022] data-active:text-[#e2e5ca] after:hidden"
        >
          Profile
        </TabsTrigger>
        <TabsTrigger
          value="Appearance"
          className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-xs text-[#a09d97] data-active:bg-[#2e3022] data-active:text-[#e2e5ca] after:hidden"
        >
          Appearance
        </TabsTrigger>
        <TabsTrigger
          value="Writing preferences"
          className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-xs text-[#a09d97] data-active:bg-[#2e3022] data-active:text-[#e2e5ca] after:hidden"
        >
          Writing preferences
        </TabsTrigger>
        <TabsTrigger
          value="Account"
          className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-xs text-[#a09d97] data-active:bg-[#2e3022] data-active:text-[#e2e5ca] after:hidden"
        >
          Account
        </TabsTrigger>
      </TabsList>
      <TabsContent value="Profile" className="w-full">
        <ProfileSettings />
      </TabsContent>
      <TabsContent value="Appearance" className="w-full">
        <AppearanceSettings />
      </TabsContent>
      <TabsContent value="Writing preferences" className="w-full">
        <WritingPreferences />
      </TabsContent>
      <TabsContent value="Account" className="w-full">
        <AccountSettings />
      </TabsContent>
    </Tabs>
  );
}

export default function SettingsPage() {
  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <PageHeader />
      <SettingsTabs />
    </div>
  );
}
