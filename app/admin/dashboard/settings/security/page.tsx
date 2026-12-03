import { SecuritySettingsForm } from "@/components/settings/security-settings-form";
import { SettingsPageLayout } from "@/components/settings/settings-page-layout";

export default function SecuritySettingsPage() {
  return (
    <SettingsPageLayout
      title="Security Settings"
      description="Manage authentication, passwords, and access policies."
    >
      <SecuritySettingsForm />
    </SettingsPageLayout>
  )
}