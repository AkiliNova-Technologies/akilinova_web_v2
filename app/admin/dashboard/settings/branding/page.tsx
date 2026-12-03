import { BrandingSettingsForm } from "@/components/settings/branding-settings-form";
import { SettingsPageLayout } from "@/components/settings/settings-page-layout";

export default function BrandingSettingsPage() {
  return (
    <SettingsPageLayout
      title="Branding Settings"
      description="Manage logos, brand colors, and visual identity."
    >
      <BrandingSettingsForm />
    </SettingsPageLayout>
  )
}