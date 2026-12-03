"use client"

import { FormEvent, useEffect, useState } from "react"
import { Loader2, Save } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useSettings } from "@/hooks/use-settings"
import { PermissionGuard } from "../auth/permission-guard"

type CompanySettings = {
  "company.name": string
  "company.legalName": string
  "company.email": string
  "company.phone": string
  "company.website": string
  "company.address": string
  "company.description": string
}

const defaultValues: CompanySettings = {
  "company.name": "AkiliNova Technologies",
  "company.legalName": "AkiliNova Technologies",
  "company.email": "",
  "company.phone": "",
  "company.website": "",
  "company.address": "",
  "company.description": "",
}

export function CompanySettingsForm() {
  const { settings, loading, saving, saveSettings } =
    useSettings<CompanySettings>("company")

  const [formData, setFormData] = useState<CompanySettings>(defaultValues)

  useEffect(() => {
    if (settings) {
      setFormData({
        ...defaultValues,
        ...settings,
      })
    }
  }, [settings])

  const updateField = (key: keyof CompanySettings, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }))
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
          <CardTitle>Company Profile</CardTitle>
          <CardDescription>
            These details represent the company across the admin platform.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company Name</Label>
              <Input
                id="company-name"
                value={formData["company.name"]}
                onChange={(e) => updateField("company.name", e.target.value)}
                placeholder="AkiliNova Technologies"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="legal-name">Legal Name</Label>
              <Input
                id="legal-name"
                value={formData["company.legalName"]}
                onChange={(e) =>
                  updateField("company.legalName", e.target.value)
                }
                placeholder="Registered company name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company-email">Email Address</Label>
              <Input
                id="company-email"
                type="email"
                value={formData["company.email"]}
                onChange={(e) => updateField("company.email", e.target.value)}
                placeholder="hello@akilinova.com"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="company-phone">Phone Number</Label>
              <Input
                id="company-phone"
                value={formData["company.phone"]}
                onChange={(e) => updateField("company.phone", e.target.value)}
                placeholder="+256..."
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="company-website">Website</Label>
              <Input
                id="company-website"
                value={formData["company.website"]}
                onChange={(e) => updateField("company.website", e.target.value)}
                placeholder="https://akilinova.com"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="company-address">Address</Label>
              <Textarea
                id="company-address"
                value={formData["company.address"]}
                onChange={(e) => updateField("company.address", e.target.value)}
                placeholder="Company office address"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="company-description">Company Description</Label>
              <Textarea
                id="company-description"
                value={formData["company.description"]}
                onChange={(e) =>
                  updateField("company.description", e.target.value)
                }
                placeholder="Brief company description"
                className="min-h-28"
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