"use client"

import { FormEvent, useEffect, useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { Loader2, Save, Mail, AlertCircle } from "lucide-react"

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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useSettings } from "@/hooks/use-settings"
import { PermissionGuard } from "../auth/permission-guard"

type IntegrationSettings = {
  "integrations.googleAnalyticsEnabled": boolean
  "integrations.googleAnalyticsId": string
  "integrations.firebaseEnabled": boolean
  "integrations.emailProvider": string
  "integrations.smtpHost": string
  "integrations.smtpPort": number
  "integrations.smtpUser": string
}

const defaultValues: IntegrationSettings = {
  "integrations.googleAnalyticsEnabled": false,
  "integrations.googleAnalyticsId": "",
  "integrations.firebaseEnabled": true,
  "integrations.emailProvider": "",
  "integrations.smtpHost": "",
  "integrations.smtpPort": 587,
  "integrations.smtpUser": "",
}

// Inner component to handle search parameter logic safely within Next.js Suspense boundaries
function SyncStatusAlerts() {
  const searchParams = useSearchParams()
  const isSuccess = searchParams.get("success") === "true"
  const errorType = searchParams.get("error")

  if (isSuccess) {
    return (
      <Alert className="border-green-500 bg-green-50/50 dark:bg-green-950/10 mb-4 rounded-xl">
        <AlertTitle className="text-green-800 dark:text-green-300 font-medium">Gmail Sync Active</AlertTitle>
        <AlertDescription className="text-green-700 dark:text-green-400 text-xs sm:text-sm">
          Your business mailbox has been linked successfully! Incoming unread inquiries will automatically convert into CRM messages.
        </AlertDescription>
      </Alert>
    )
  }

  if (errorType) {
    return (
      <Alert variant="destructive" className="mb-4 rounded-xl">
        <AlertCircle className="size-4" />
        <AlertTitle className="font-medium">Connection Failed</AlertTitle>
        <AlertDescription className="text-xs sm:text-sm">
          Google authentication flow failed ({errorType}). Please check your environment variables or console configurations.
        </AlertDescription>
      </Alert>
    )
  }

  return null
}

export function IntegrationSettingsForm() {
  const { settings, loading, saving, saveSettings } =
    useSettings<IntegrationSettings>("integrations")

  const [formData, setFormData] =
    useState<IntegrationSettings>(defaultValues)
  const [isRedirecting, setIsRedirecting] = useState(false)

  useEffect(() => {
    if (settings) {
      setFormData({
        ...defaultValues,
        ...settings,
      })
    }
  }, [settings])

  const updateField = <K extends keyof IntegrationSettings>(
    key: K,
    value: IntegrationSettings[K]
  ) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await saveSettings(formData)
  }

  const handleLinkGmail = () => {
    setIsRedirecting(true)
    // Send browser straight to our brand-new backend handler route
    window.location.href = "/api/admin/integrations/google"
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
    <div className="space-y-6">
      <Suspense fallback={null}>
        <SyncStatusAlerts />
      </Suspense>

      <form onSubmit={handleSubmit}>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>External Services</CardTitle>
            <CardDescription>
              Configure analytics, Firebase, and communication service settings.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Added: Gmail API Integration Segment Section row container */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-dashed border-muted-foreground/30 bg-muted/30 p-4">
              <div className="flex gap-3">
                <div className="p-2 bg-red-50 dark:bg-red-950/20 rounded-lg shrink-0 flex items-center justify-center border border-red-100 dark:border-red-900/30">
                  <Mail className="size-5 text-red-600 dark:text-red-400" />
                </div>
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium">Gmail Workspace Inbox Loop</Label>
                  <p className="text-xs text-muted-foreground max-w-xl">
                    Hook up your primary administration workspace inbox to parse, log, and sync live emails to client records.
                  </p>
                </div>
              </div>

              <PermissionGuard permission="settings.update">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleLinkGmail}
                  disabled={isRedirecting}
                  className="w-full sm:w-auto shrink-0 text-xs sm:text-sm h-9"
                >
                  {isRedirecting ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    "Authorize Workspace Email"
                  )}
                </Button>
              </PermissionGuard>
            </div>

            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label>Enable Google Analytics</Label>
                <p className="text-sm text-muted-foreground">
                  Track public website traffic and engagement.
                </p>
              </div>

              <Switch
                checked={formData["integrations.googleAnalyticsEnabled"]}
                onCheckedChange={(checked) =>
                  updateField("integrations.googleAnalyticsEnabled", checked)
                }
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ga-id">Google Analytics ID</Label>
                <Input
                  id="ga-id"
                  value={formData["integrations.googleAnalyticsId"]}
                  onChange={(e) =>
                    updateField("integrations.googleAnalyticsId", e.target.value)
                  }
                  placeholder="G-XXXXXXXXXX"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email-provider">Email Provider</Label>
                <Input
                  id="email-provider"
                  value={formData["integrations.emailProvider"]}
                  onChange={(e) =>
                    updateField("integrations.emailProvider", e.target.value)
                  }
                  placeholder="SMTP, Resend, SendGrid..."
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <Label>Firebase Enabled</Label>
                <p className="text-sm text-muted-foreground">
                  Used for Google authentication and future app services.
                </p>
              </div>

              <Switch
                checked={formData["integrations.firebaseEnabled"]}
                onCheckedChange={(checked) =>
                  updateField("integrations.firebaseEnabled", checked)
                }
              />
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="smtp-host">SMTP Host</Label>
                <Input
                  id="smtp-host"
                  value={formData["integrations.smtpHost"]}
                  onChange={(e) =>
                    updateField("integrations.smtpHost", e.target.value)
                  }
                  placeholder="smtp.example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="smtp-port">SMTP Port</Label>
                <Input
                  id="smtp-port"
                  type="number"
                  value={formData["integrations.smtpPort"]}
                  onChange={(e) =>
                    updateField("integrations.smtpPort", Number(e.target.value))
                  }
                  placeholder="587"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="smtp-user">SMTP User</Label>
                <Input
                  id="smtp-user"
                  value={formData["integrations.smtpUser"]}
                  onChange={(e) =>
                    updateField("integrations.smtpUser", e.target.value)
                  }
                  placeholder="mailer@example.com"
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
    </div>
  )
}