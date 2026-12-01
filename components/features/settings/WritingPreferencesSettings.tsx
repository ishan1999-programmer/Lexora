import SettingsPanel from "./SettingsPannel";
import SettingsFieldRow from "./SettingsFieldRow";
import SettingsSelect from "./SettingsSelect";

export default function WritingPreferencesSettings() {
  return (
    <SettingsPanel
      title="Writing preferences"
      description="Set a helpful starting point for new results."
    >
      <SettingsFieldRow
        id="default-tone"
        label="Default tone"
        help="Applied when a tone is not specified."
      >
        <SettingsSelect
          id="default-tone"
          value="Professional"
          options={["Professional", "Friendly", "Confident", "Academic"]}
        />
      </SettingsFieldRow>
      <SettingsFieldRow
        id="preferred-language"
        label="Preferred language"
        help="Language for generated results."
      >
        <SettingsSelect
          id="preferred-language"
          value="English (US)"
          options={["English (US)", "English (UK)", "Spanish"]}
        />
      </SettingsFieldRow>
      <SettingsFieldRow
        id="writing-style"
        label="Writing style"
        help="Keep your drafts close to your voice."
      >
        <SettingsSelect
          id="writing-style"
          value="Clear and concise"
          options={["Clear and concise", "Detailed", "Warm and conversational"]}
        />
      </SettingsFieldRow>
    </SettingsPanel>
  );
}
