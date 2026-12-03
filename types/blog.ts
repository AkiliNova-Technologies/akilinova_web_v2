export type BlogStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED"

export interface BlogAuthor {
  id?: string
  name: string
  avatar?: string | null
  role?: string | null
  bio?: string | null
  website?: string | null
  socialLinks?: {
    twitter?: string | null
    linkedin?: string | null
    github?: string | null
  }
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featuredImage?: string | null

  author?: BlogAuthor | null
  categories: BlogCategory[]
  tags: string[]

  readTime: number
  publishedAt?: string | null
  updatedAt: string
  createdAt?: string

  isPublished: boolean
  isFeatured: boolean
  allowComments: boolean

  viewCount: number
  likeCount: number
  commentCount: number

  seoTitle?: string | null
  metaDescription?: string | null
  metaKeywords: string[]
  canonicalUrl?: string | null

  status: BlogStatus
  scheduledAt?: string | null

  [key: string]: unknown
}

export interface BlogListResponse {
  data: BlogPost[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}