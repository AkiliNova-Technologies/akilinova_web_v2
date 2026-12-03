import { IntegrationSettingsForm } from "@/components/settings/integration-settings-form";
import { SettingsPageLayout } from "@/components/settings/settings-page-layout";

export default function IntegrationsSettingsPage() {
  return (
    <SettingsPageLayout
      title="Integrations"
      description="Manage third-party services and external platform connections."
    >
      <IntegrationSettingsForm />
    </SettingsPageLayout>
  )
}