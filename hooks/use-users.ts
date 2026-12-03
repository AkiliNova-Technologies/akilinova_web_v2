"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"
import { UserRole, UserStatus } from "@prisma/client"

import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
  updateUserRole,
  updateUserStatus,
  type UsersQuery,
} from "@/lib/api/users"

export function useUsers(initialQuery?: UsersQuery) {
  const [users, setUsers] = useState<unknown[]>([])
  const [stats, setStats] = useState<unknown>(null)
  const [query, setQuery] = useState<UsersQuery>(initialQuery || {})
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true)
      const data = await getUsers(query)
      setUsers(data.users || [])
      setStats(data.stats || null)
    } catch (error) {
      toast.error("Failed to load users")
    } finally {
      setLoading(false)
    }
  }, [query])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  async function addUser(payload: Parameters<typeof createUser>[0]) {
    try {
      setSubmitting(true)
      await createUser(payload)
      toast.success("User created successfully")
      await loadUsers()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create user")
    } finally {
      setSubmitting(false)
    }
  }

  async function editUser(id: string, payload: Parameters<typeof updateUser>[1]) {
    try {
      setSubmitting(true)
      await updateUser(id, payload)
      toast.success("User updated successfully")
      await loadUsers()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update user")
    } finally {
      setSubmitting(false)
    }
  }

  async function changeUserStatus(id: string, status: UserStatus) {
    try {
      await updateUserStatus(id, status)
      toast.success("User status updated")
      await loadUsers()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update status")
    }
  }

  async function changeUserRole(id: string, role: UserRole) {
    try {
      await updateUserRole(id, role)
      toast.success("User role updated")
      await loadUsers()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update role")
    }
  }

  async function removeUser(id: string) {
    try {
      await deleteUser(id)
      toast.success("User deleted successfully")
      await loadUsers()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete user")
    }
  }

  return {
    users,
    stats,
    query,
    loading,
    submitting,
    setQuery,
    refresh: loadUsers,
    addUser,
    editUser,
    removeUser,
    changeUserStatus,
    changeUserRole,
  }
}