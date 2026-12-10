import { Button } from "@/components/ui/button";
import SettingsPanel from "./SettingsPanel";
import SettingsFieldRow from "./SettingsFieldRow";

export default function AccountSettings() {
  return (
    <SettingsPanel
      title="Account"
      description="Manage sign-in and account actions."
    >
      <SettingsFieldRow
        id="password"
        label="Password"
        help="Last updated recently."
      >
        <Button
          id="password"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-border bg-secondary px-[9px] text-[13px] text-foreground hover:bg-muted"
        >
          Change password
        </Button>
      </SettingsFieldRow>
      <SettingsFieldRow
        id="sign-out"
        label="Sign out"
        help="End your current session."
      >
        <Button
          id="sign-out"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-border bg-secondary px-[9px] text-[13px] text-foreground hover:bg-muted"
        >
          Sign out
        </Button>
      </SettingsFieldRow>
      <SettingsFieldRow
        id="delete-account"
        label="Delete account"
        help="Remove your account and associated data."
      >
        <Button
          id="delete-account"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#493737] bg-transparent px-[9px] text-[13px] text-[#dc9b9b] hover:bg-destructive/10 hover:text-destructive"
        >
          Delete account
        </Button>
      </SettingsFieldRow>
    </SettingsPanel>
  );
}
