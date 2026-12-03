import { SettingsPageLayout } from "@/components/settings/settings-page-layout";
import { SystemSettingsForm } from "@/components/settings/system-settings-form";

export default function SystemSettingsPage() {
  return (
    <SettingsPageLayout
      title="System Settings"
      description="Configure platform behavior and maintenance options."
    >
      <SystemSettingsForm />
    </SettingsPageLayout>
  )
}