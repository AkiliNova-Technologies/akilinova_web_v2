import {
  ClientStatus,
  ClientType,
  LeadPriority,
  LeadSource,
  LeadStatus,
  MessageDirection,
  MessageStatus,
} from "@prisma/client"

export type {
  LeadStatus,
  LeadPriority,
  LeadSource,
  ClientType,
  ClientStatus,
  MessageStatus,
  MessageDirection,
}

export type LeadPayload = {
  name: string
  email?: string | null
  phone?: string | null
  company?: string | null
  jobTitle?: string | null
  source?: LeadSource
  status?: LeadStatus
  priority?: LeadPriority
  serviceInterest?: string | null
  budget?: number | null
  estimatedValue?: number | null
  probability?: number
  message?: string | null
  notes?: string | null
  followUpAt?: string | null
  assignedToId?: string | null
  clientId?: string | null
  lostReason?: string | null
}

export type ClientPayload = {
  name: string
  companyName?: string | null
  email?: string | null
  phone?: string | null
  website?: string | null
  industry?: string | null
  type?: ClientType
  status?: ClientStatus
  country?: string | null
  city?: string | null
  address?: string | null
  notes?: string | null
  contactPersonName?: string | null
  contactPersonEmail?: string | null
  contactPersonPhone?: string | null
  assignedToId?: string | null
}

export type MessagePayload = {
  subject?: string | null
  message: string
  status?: MessageStatus
  direction?: MessageDirection
  senderName?: string | null
  senderEmail?: string | null
  senderPhone?: string | null
  leadId?: string | null
  clientId?: string | null
  assignedToId?: string | null
  metadata?: Record<string, unknown> | null
}

export type CRMLead = {
  id: string
  name: string
  email?: string | null
  phone?: string | null
  company?: string | null
  jobTitle?: string | null
  source: LeadSource
  status: LeadStatus
  priority: LeadPriority
  serviceInterest?: string | null
  budget?: number | null
  estimatedValue?: number | null
  probability?: number | null
  message?: string | null
  notes?: string | null
  followUpAt?: string | Date | null
  assignedToId?: string | null
  clientId?: string | null
  createdAt: string | Date
  updatedAt: string | Date
}

export type CRMClient = {
  id: string
  name: string
  companyName?: string | null
  email?: string | null
  phone?: string | null
  website?: string | null
  industry?: string | null
  type: ClientType
  status: ClientStatus
  country?: string | null
  city?: string | null
  address?: string | null
  notes?: string | null
  contactPersonName?: string | null
  contactPersonEmail?: string | null
  contactPersonPhone?: string | null
  assignedToId?: string | null
  createdAt: string | Date
  updatedAt: string | Date
}

export type CRMUserOption = {
  id: string
  name: string
  email?: string | null
  avatar?: string | null
}

export type CRMMessage = {
  id: string
  subject?: string | null
  message: string
  htmlMessage?: string | null

  status: MessageStatus
  direction: MessageDirection

  senderName?: string | null
  senderEmail?: string | null
  senderPhone?: string | null

  leadId?: string | null
  clientId?: string | null
  assignedToId?: string | null

  lead?: {
    id: string
    name: string
  } | null

  client?: {
    id: string
    name: string
  } | null

  assignedTo?: CRMUserOption | null

  repliedAt?: string | Date | null
  archivedAt?: string | Date | null

  metadata?: Record<string, unknown> | null

  createdAt: string | Date
  updatedAt: string | Date
}

export type LeadOption = Pick<
  CRMLead,
  "id" | "name" | "email" | "phone" | "company"
>

export type ClientOption = Pick<
  CRMClient,
  | "id"
  | "name"
  | "email"
  | "phone"
  | "companyName"
  | "contactPersonName"
  | "contactPersonEmail"
  | "contactPersonPhone"
>