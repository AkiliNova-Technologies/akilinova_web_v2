"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"
import { getSettingsGroup, updateSettingsGroup } from "@/lib/api/settings"

export function useSettings<T extends Record<string, unknown>>(group: string) {
  const [settings, setSettings] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const loadSettings = useCallback(async () => {
    try {
      setLoading(true)
      const data = await getSettingsGroup<T>(group)
      setSettings(data)
    } catch {
      toast.error("Failed to load settings")
    } finally {
      setLoading(false)
    }
  }, [group])

  const saveSettings = async (payload: T) => {
    try {
      setSaving(true)
      await updateSettingsGroup(group, payload)
      setSettings(payload)
      toast.success("Settings saved successfully")
    } catch {
      toast.error("Failed to save settings")
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    loadSettings()
  }, [loadSettings])

  return {
    settings,
    loading,
    saving,
    saveSettings,
    reloadSettings: loadSettings,
  }
}