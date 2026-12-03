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
import { useSettings } from "@/hooks/use-settings"
import { PermissionGuard } from "../auth/permission-guard"

type SecuritySettings = {
  "security.requireEmailVerification": boolean
  "security.allowGoogleAuth": boolean
  "security.allowCredentialsLogin": boolean
  "security.sessionDurationDays": number
  "security.maxLoginAttempts": number
}

const defaultValues: SecuritySettings = {
  "security.requireEmailVerification": true,
  "security.allowGoogleAuth": true,
  "security.allowCredentialsLogin": true,
  "security.sessionDurationDays": 7,
  "security.maxLoginAttempts": 5,
}

export function SecuritySettingsForm() {
  const { settings, loading, saving, saveSettings } =
    useSettings<SecuritySettings>("security")

  const [formData, setFormData] = useState<SecuritySettings>(defaultValues)

  useEffect(() => {
    if (settings) {
      setFormData({
        ...defaultValues,
        ...settings,
      })
    }
  }, [settings])

  const updateField = <K extends keyof SecuritySettings>(
    key: K,
    value: SecuritySettings[K]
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
          <CardTitle>Access Protection</CardTitle>
          <CardDescription>
            Control how admins sign in and how long sessions remain active.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label>Require Email Verification</Label>
                <p className="text-sm text-muted-foreground">
                  Only verified users can access the admin dashboard.
                </p>
              </div>

              <Switch
                checked={formData["security.requireEmailVerification"]}
                onCheckedChange={(checked) =>
                  updateField("security.requireEmailVerification", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label>Allow Google Auth</Label>
                <p className="text-sm text-muted-foreground">
                  Enable Firebase Google authentication for admins.
                </p>
              </div>

              <Switch
                checked={formData["security.allowGoogleAuth"]}
                onCheckedChange={(checked) =>
                  updateField("security.allowGoogleAuth", checked)
                }
              />
            </div>

            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label>Allow Credentials Login</Label>
                <p className="text-sm text-muted-foreground">
                  Allow admins to sign in using email and password.
                </p>
              </div>

              <Switch
                checked={formData["security.allowCredentialsLogin"]}
                onCheckedChange={(checked) =>
                  updateField("security.allowCredentialsLogin", checked)
                }
              />
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="session-duration">Session Duration Days</Label>
              <Input
                id="session-duration"
                type="number"
                min={1}
                value={formData["security.sessionDurationDays"]}
                onChange={(e) =>
                  updateField(
                    "security.sessionDurationDays",
                    Number(e.target.value)
                  )
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="max-login-attempts">Max Login Attempts</Label>
              <Input
                id="max-login-attempts"
                type="number"
                min={1}
                value={formData["security.maxLoginAttempts"]}
                onChange={(e) =>
                  updateField(
                    "security.maxLoginAttempts",
                    Number(e.target.value)
                  )
                }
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