"use client"

import { FormEvent, useEffect, useState } from "react"
import { Loader2, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useSettings } from "@/hooks/use-settings"
import { PermissionGuard } from "../auth/permission-guard"

type BrandingSettings = {
  "branding.logoUrl": string
  "branding.faviconUrl": string
  "branding.primaryColor": string
  "branding.secondaryColor": string
  "branding.accentColor": string
}

const defaultValues: BrandingSettings = {
  "branding.logoUrl": "",
  "branding.faviconUrl": "",
  "branding.primaryColor": "#0f172a",
  "branding.secondaryColor": "#64748b",
  "branding.accentColor": "#2563eb",
}

export function BrandingSettingsForm() {
  const { settings, loading, saving, saveSettings } =
    useSettings<BrandingSettings>("branding")

  const [formData, setFormData] = useState<BrandingSettings>(defaultValues)

  useEffect(() => {
    if (settings) {
      setFormData({
        ...defaultValues,
        ...settings,
      })
    }
  }, [settings])

  const updateField = (key: keyof BrandingSettings, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await saveSettings(formData)
  }

  if (loading) {
    return (
      <Card className="rounded-2xl">
        <CardContent className="flex min-h-64 items-center justify-center">
          <Loader2 className="size-5 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card className="rounded-2xl">
        <CardHeader>
          <CardTitle>Brand Identity</CardTitle>
          <CardDescription>
            Configure the visual identity used across the admin dashboard.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="logo-url">Logo URL</Label>
              <Input
                id="logo-url"
                value={formData["branding.logoUrl"]}
                onChange={(e) =>
                  updateField("branding.logoUrl", e.target.value)
                }
                placeholder="/logo.png"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="favicon-url">Favicon URL</Label>
              <Input
                id="favicon-url"
                value={formData["branding.faviconUrl"]}
                onChange={(e) =>
                  updateField("branding.faviconUrl", e.target.value)
                }
                placeholder="/favicon.ico"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="primary-color">Primary Color</Label>
              <Input
                id="primary-color"
                type="color"
                value={formData["branding.primaryColor"]}
                onChange={(e) =>
                  updateField("branding.primaryColor", e.target.value)
                }
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="secondary-color">Secondary Color</Label>
              <Input
                id="secondary-color"
                type="color"
                value={formData["branding.secondaryColor"]}
                onChange={(e) =>
                  updateField("branding.secondaryColor", e.target.value)
                }
                className="h-11"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accent-color">Accent Color</Label>
              <Input
                id="accent-color"
                type="color"
                value={formData["branding.accentColor"]}
                onChange={(e) =>
                  updateField("branding.accentColor", e.target.value)
                }
                className="h-11"
              />
            </div>
          </div>

          <div className="flex justify-end border-t pt-5">
            <PermissionGuard permission="settings.update">
            <Button type="submit" disabled={saving}>
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  Save Changes
                </>
              )}
            </Button>
            </PermissionGuard>
          </div>
        </CardContent>
      </Card>
    </form>
  )
}