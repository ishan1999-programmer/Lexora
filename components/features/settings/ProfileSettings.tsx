import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import SettingsPanel from "./SettingsPannel";
import SettingsFieldRow from "./SettingsFieldRow";

export default function ProfileSettings() {
  return (
    <SettingsPanel
      title="Profile"
      description="How you appear in your workspace."
    >
      <SettingsFieldRow
        id="profile-name"
        label="Name"
        help="Shown on your account and workspace."
      >
        <Input
          id="profile-name"
          defaultValue="Sam Taylor"
          className="h-[35px] rounded-[5px] border-[#3a3a3a] bg-[#202020] px-[10px] text-[13px] shadow-none focus-visible:ring-0"
        />
      </SettingsFieldRow>
      <SettingsFieldRow
        id="profile-email"
        label="Email address"
        help="Used for account messages."
      >
        <Input
          id="profile-email"
          type="email"
          defaultValue="sam.taylor@example.com"
          className="h-[35px] rounded-[5px] border-[#3a3a3a] bg-[#202020] px-[10px] text-[13px] shadow-none focus-visible:ring-0"
        />
      </SettingsFieldRow>
      <SettingsFieldRow
        id="profile-photo"
        label="Profile photo"
        help="A simple initial avatar is used in this prototype."
      >
        <Button
          id="profile-photo"
          variant="outline"
          size="xs"
          className="h-[30px] rounded-md border-[#393939] bg-[#242424] px-[9px] text-[13px] text-[#deddd8] hover:bg-[#303030]"
        >
          Change photo
        </Button>
      </SettingsFieldRow>
    </SettingsPanel>
  );
}
