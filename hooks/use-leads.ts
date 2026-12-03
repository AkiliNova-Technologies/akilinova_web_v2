"use client"

import { useCallback, useEffect, useState } from "react"

import {
  createLead,
  deleteLead,
  getLeads,
  updateLead,
} from "@/lib/api/leads"

import type { CRMLead, LeadPayload } from "@/types/crm"

type GetLeadsResponse = {
  leads?: CRMLead[]
}

export function useLeads() {
  const [leads, setLeads] = useState<CRMLead[]>([])
  const [loading, setLoading] = useState(true)

  const loadLeads = useCallback(async () => {
    try {
      setLoading(true)

      const data = (await getLeads()) as GetLeadsResponse

      setLeads(data.leads ?? [])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadLeads()
  }, [loadLeads])

  return {
    leads,
    loading,
    reload: loadLeads,

    createLead: async (payload: LeadPayload) => {
      await createLead(payload)
      await loadLeads()
    },

    updateLead: async (
      id: string,
      payload: Partial<LeadPayload>
    ) => {
      await updateLead(id, payload)
      await loadLeads()
    },

    deleteLead: async (id: string) => {
      await deleteLead(id)
      await loadLeads()
    },
  }
}