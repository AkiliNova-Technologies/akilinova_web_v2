"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import {
  createDepartment,
  deleteDepartment,
  getDepartments,
  updateDepartment,
} from "@/lib/api/departments"

export function useDepartments() {
  const [departments, setDepartments] = useState<unknown[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const loadDepartments = useCallback(async () => {
    try {
      setLoading(true)
      const data = await getDepartments()
      setDepartments(data.departments || [])
    } catch {
      toast.error("Failed to load departments")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadDepartments()
  }, [loadDepartments])

  async function addDepartment(payload: Parameters<typeof createDepartment>[0]) {
    try {
      setSubmitting(true)
      await createDepartment(payload)
      toast.success("Department created successfully")
      await loadDepartments()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create department")
    } finally {
      setSubmitting(false)
    }
  }

  async function editDepartment(
    id: string,
    payload: Parameters<typeof updateDepartment>[1]
  ) {
    try {
      setSubmitting(true)
      await updateDepartment(id, payload)
      toast.success("Department updated successfully")
      await loadDepartments()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update department")
    } finally {
      setSubmitting(false)
    }
  }

  async function removeDepartment(id: string) {
    try {
      await deleteDepartment(id)
      toast.success("Department deleted successfully")
      await loadDepartments()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete department")
    }
  }

  return {
    departments,
    loading,
    submitting,
    refresh: loadDepartments,
    addDepartment,
    editDepartment,
    removeDepartment,
  }
}