"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import {
  addTeamMember,
  createTeam,
  deleteTeam,
  getTeams,
  removeTeamMember,
  updateTeam,
} from "@/lib/api/teams"

export function useTeams() {
  const [teams, setTeams] = useState<unknown[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const loadTeams = useCallback(async () => {
    try {
      setLoading(true)
      const data = await getTeams()
      setTeams(data.teams || [])
    } catch {
      toast.error("Failed to load teams")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTeams()
  }, [loadTeams])

  async function addTeam(payload: Parameters<typeof createTeam>[0]) {
    try {
      setSubmitting(true)
      await createTeam(payload)
      toast.success("Team created successfully")
      await loadTeams()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to create team")
    } finally {
      setSubmitting(false)
    }
  }

  async function editTeam(id: string, payload: Parameters<typeof updateTeam>[1]) {
    try {
      setSubmitting(true)
      await updateTeam(id, payload)
      toast.success("Team updated successfully")
      await loadTeams()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update team")
    } finally {
      setSubmitting(false)
    }
  }

  async function removeTeam(id: string) {
    try {
      await deleteTeam(id)
      toast.success("Team deleted successfully")
      await loadTeams()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete team")
    }
  }

  async function assignMember(teamId: string, userId: string) {
    try {
      await addTeamMember(teamId, userId)
      toast.success("Member added to team")
      await loadTeams()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to add member")
    }
  }

  async function unassignMember(teamId: string, userId: string) {
    try {
      await removeTeamMember(teamId, userId)
      toast.success("Member removed from team")
      await loadTeams()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to remove member")
    }
  }

  return {
    teams,
    loading,
    submitting,
    refresh: loadTeams,
    addTeam,
    editTeam,
    removeTeam,
    assignMember,
    unassignMember,
  }
}