import { CompanySettingsForm } from "@/components/settings/company-settings-form"
import { SettingsPageLayout } from "@/components/settings/settings-page-layout"

export default function CompanySettingsPage() {
  return (
    <SettingsPageLayout
      title="Company Settings"
      description="Manage company identity, contact details, and business information."
    >
      <CompanySettingsForm />
    </SettingsPageLayout>
  )
}