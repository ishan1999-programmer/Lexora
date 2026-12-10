import {
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import SettingsFieldRow from "./SettingsFieldRow";
import ChangePasswordDialog from "./ChangePasswordDialog";
import DeleteAccountDialog from "./DeleteAccountDialog";
import SignOutButton from "./SignOutButton";

export default function AccountSettings() {
  return (
    <section className="w-full max-w-[690px]">
      <CardHeader className="gap-1 px-0 pb-0">
        <CardTitle className="text-[19px] font-semibold leading-normal">
          Account
        </CardTitle>
        <CardDescription className="text-[13px] text-muted-foreground">
          Manage sign-in and account actions.
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0 pt-[6px]">
        <SettingsFieldRow
          id="password"
          label="Password"
          help="Last updated recently."
        >
          <ChangePasswordDialog />
        </SettingsFieldRow>
        <SettingsFieldRow
          id="sign-out"
          label="Sign out"
          help="End your current session."
        >
          <SignOutButton />
        </SettingsFieldRow>
        <SettingsFieldRow
          id="delete-account"
          label="Delete account"
          help="Remove your account and associated data."
        >
          <DeleteAccountDialog />
        </SettingsFieldRow>
      </CardContent>
    </section>
  );
}
