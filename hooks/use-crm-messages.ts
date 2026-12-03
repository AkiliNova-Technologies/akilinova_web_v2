"use client"

import { useCallback, useEffect, useState } from "react"

import {
  createCrmMessage,
  deleteCrmMessage,
  getCrmMessages,
  updateCrmMessage,
} from "@/lib/api/crm-messages"
import type { CRMMessage, MessagePayload } from "@/types/crm"

type GetCrmMessagesResponse = {
  messages?: CRMMessage[]
}

export function useCrmMessages() {
  const [messages, setMessages] = useState<CRMMessage[]>([])
  const [loading, setLoading] = useState(true)

  const loadMessages = useCallback(async () => {
    try {
      setLoading(true)

      const data = (await getCrmMessages()) as GetCrmMessagesResponse

      setMessages(data.messages ?? [])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadMessages()
  }, [loadMessages])

  return {
    messages,
    loading,
    reload: loadMessages,

    createMessage: async (payload: MessagePayload) => {
      await createCrmMessage(payload)
      await loadMessages()
    },

    updateMessage: async (id: string, payload: Partial<MessagePayload>) => {
      await updateCrmMessage(id, payload)
      await loadMessages()
    },

    deleteMessage: async (id: string) => {
      await deleteCrmMessage(id)
      await loadMessages()
    },
  }
}