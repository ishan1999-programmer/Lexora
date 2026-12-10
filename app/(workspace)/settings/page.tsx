import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProfileSettings from "@/features/settings/components/ProfileSettings";
import AppearanceSettings from "@/features/settings/components/AppearanceSettings";
import WritingPreferencesSettings from "@/features/settings/components/WritingPreferencesSettings";
import AccountSettings from "@/features/settings/components/AccountSettings";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function SettingsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const name = session?.user?.name || "";

  return (
    <div className="w-full px-5 pb-[72px] pt-[37px] sm:px-8 lg:px-[42px]">
      <header className="mb-7">
        <p className="mb-2 text-[13px] text-muted-foreground">Preferences</p>
        <h1 className="mb-[7px] font-heading text-[30px] font-semibold leading-tight tracking-[-0.8px] text-foreground">
          Settings
        </h1>
        <p className="text-[15px] text-muted-foreground">
          Make your workspace feel like yours.
        </p>
      </header>
      <Tabs
        defaultValue="Profile"
        orientation="vertical"
        className="grid grid-cols-1 items-start gap-7 sm:grid-cols-[190px_minmax(0,1fr)] sm:gap-11"
      >
        <TabsList
          variant="line"
          className="flex h-auto w-full flex-row items-center justify-start gap-1 overflow-x-auto rounded-none border-b border-border bg-transparent p-0 pb-2 sm:flex-col sm:items-stretch sm:border-b-0 sm:border-r sm:pb-0 sm:pr-[14px]"
        >
          <TabsTrigger
            value="Profile"
            className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-sm text-muted-foreground data-active:bg-accent data-active:text-accent-foreground after:hidden"
          >
            Profile
          </TabsTrigger>
          <TabsTrigger
            value="Appearance"
            className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-sm text-muted-foreground data-active:bg-accent data-active:text-accent-foreground after:hidden"
          >
            Appearance
          </TabsTrigger>
          <TabsTrigger
            value="Writing preferences"
            className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-sm text-muted-foreground data-active:bg-accent data-active:text-accent-foreground after:hidden"
          >
            Writing preferences
          </TabsTrigger>
          <TabsTrigger
            value="Account"
            className="h-auto flex-none justify-start rounded-[5px] px-[10px] py-[9px] text-sm text-muted-foreground data-active:bg-accent data-active:text-accent-foreground after:hidden"
          >
            Account
          </TabsTrigger>
        </TabsList>
        <TabsContent value="Profile" className="w-full">
          <ProfileSettings currentName={name} />
        </TabsContent>
        <TabsContent value="Appearance" className="w-full">
          <AppearanceSettings />
        </TabsContent>
        <TabsContent value="Writing preferences" className="w-full">
          <WritingPreferencesSettings />
        </TabsContent>
        <TabsContent value="Account" className="w-full">
          <AccountSettings />
        </TabsContent>
      </Tabs>
    </div>
  );
}
