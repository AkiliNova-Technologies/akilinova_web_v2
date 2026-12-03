"use client"

import * as React from "react"

type AdminUser = {
  id: string
  name: string
  email: string
  avatar?: string | null
  role: string
  provider?: string
  emailVerified?: boolean
}

type AdminContextValue = {
  user: AdminUser | null
  loading: boolean
  refresh: () => Promise<void>
}

const AdminContext = React.createContext<AdminContextValue | null>(null)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AdminUser | null>(null)
  const [loading, setLoading] = React.useState(true)

  const refresh = React.useCallback(async () => {
    try {
      const response = await fetch("/api/admin/auth/me", {
        cache: "no-store",
      })

      if (!response.ok) {
        setUser(null)
        return
      }

      const data = await response.json()
      setUser(data.user)
    } catch {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    refresh()
  }, [refresh])

  return (
    <AdminContext.Provider value={{ user, loading, refresh }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = React.useContext(AdminContext)

  if (!context) {
    throw new Error("useAdmin must be used inside AdminProvider")
  }

  return context
}