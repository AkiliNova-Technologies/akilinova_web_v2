"use client"

import { useCallback, useEffect, useState } from "react"

import {
  createClient,
  deleteClient,
  getClients,
  updateClient,
} from "@/lib/api/clients"

import type {
  CRMClient,
  ClientPayload,
} from "@/types/crm"

type GetClientsResponse = {
  clients?: CRMClient[]
}

export function useClients() {
  const [clients, setClients] = useState<CRMClient[]>([])
  const [loading, setLoading] = useState(true)

  const loadClients = useCallback(async () => {
    try {
      setLoading(true)

      const data = (await getClients()) as GetClientsResponse

      setClients(data.clients ?? [])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadClients()
  }, [loadClients])

  return {
    clients,
    loading,
    reload: loadClients,

    createClient: async (payload: ClientPayload) => {
      await createClient(payload)
      await loadClients()
    },

    updateClient: async (
      id: string,
      payload: Partial<ClientPayload>
    ) => {
      await updateClient(id, payload)
      await loadClients()
    },

    deleteClient: async (id: string) => {
      await deleteClient(id)
      await loadClients()
    },
  }
}