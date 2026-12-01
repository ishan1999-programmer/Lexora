import SettingsPanel from "./SettingsPannel";
import SettingsFieldRow from "./SettingsFieldRow";
import SettingsSelect from "./SettingsSelect";

export default function AppearanceSettings() {
  return (
    <SettingsPanel
      title="Appearance"
      description="Make WriteAI feel comfortable to work in."
    >
      <SettingsFieldRow
        id="theme"
        label="Theme"
        help="Choose your preferred appearance."
      >
        <SettingsSelect
          id="theme"
          value="Dark"
          options={["Dark", "Light", "System"]}
        />
      </SettingsFieldRow>
    </SettingsPanel>
  );
}
