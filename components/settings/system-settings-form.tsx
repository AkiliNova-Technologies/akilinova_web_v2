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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { useSettings } from "@/hooks/use-settings"
import { PermissionGuard } from "../auth/permission-guard"

type SystemSettings = {
  "system.maintenanceMode": boolean
  "system.maintenanceMessage": string
  "system.defaultTimezone": string
  "system.defaultCurrency": string
  "system.recordsPerPage": number
  "system.enableActivityLogs": boolean
}

const defaultValues: SystemSettings = {
  "system.maintenanceMode": false,
  "system.maintenanceMessage": "",
  "system.defaultTimezone": "Africa/Kampala",
  "system.defaultCurrency": "UGX",
  "system.recordsPerPage": 10,
  "system.enableActivityLogs": true,
}

export function SystemSettingsForm() {
  const { settings, loading, saving, saveSettings } =
    useSettings<SystemSettings>("system")

  const initialData = {
  ...defaultValues,
  ...(settings ?? {}),
}

const [formData, setFormData] =
  useState<SystemSettings>(initialData)

   
  useEffect(() => {
    if (settings) {
      setFormData({
        ...defaultValues,
        ...settings,
      })
    }
  }, [settings])

  const updateField = <K extends keyof SystemSettings>(
    key: K,
    value: SystemSettings[K]
  ) => {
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
          <CardTitle>Platform Behavior</CardTitle>
          <CardDescription>
            Configure global defaults that affect the admin system.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="flex items-center justify-between rounded-xl border p-4">
            <div>
              <Label>Maintenance Mode</Label>
              <p className="text-sm text-muted-foreground">
                Temporarily restrict access while updates are being made.
              </p>
            </div>

            <Switch
              checked={formData["system.maintenanceMode"]}
              onCheckedChange={(checked) =>
                updateField("system.maintenanceMode", checked)
              }
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="maintenance-message">Maintenance Message</Label>
            <Textarea
              id="maintenance-message"
              value={formData["system.maintenanceMessage"]}
              onChange={(e) =>
                updateField("system.maintenanceMessage", e.target.value)
              }
              placeholder="We are currently performing scheduled maintenance."
              className="min-h-24"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="default-timezone">Default Timezone</Label>
              <Input
                id="default-timezone"
                value={formData["system.defaultTimezone"]}
                onChange={(e) =>
                  updateField("system.defaultTimezone", e.target.value)
                }
                placeholder="Africa/Kampala"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="default-currency">Default Currency</Label>
              <Input
                id="default-currency"
                value={formData["system.defaultCurrency"]}
                onChange={(e) =>
                  updateField("system.defaultCurrency", e.target.value)
                }
                placeholder="UGX"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="records-per-page">Records Per Page</Label>
              <Input
                id="records-per-page"
                type="number"
                min={5}
                max={100}
                value={formData["system.recordsPerPage"]}
                onChange={(e) =>
                  updateField("system.recordsPerPage", Number(e.target.value))
                }
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border p-4">
            <div>
              <Label>Enable Activity Logs</Label>
              <p className="text-sm text-muted-foreground">
                Track important admin actions for auditing and accountability.
              </p>
            </div>

            <Switch
              checked={formData["system.enableActivityLogs"]}
              onCheckedChange={(checked) =>
                updateField("system.enableActivityLogs", checked)
              }
            />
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