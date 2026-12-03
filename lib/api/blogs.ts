import type { BlogListResponse, BlogPost } from "@/types/blog"

type BlogPayload = Partial<BlogPost> & {
  authorId?: string | null
  categoryIds?: string[]
}

export async function getBlogPosts(params?: {
  page?: number
  limit?: number
  search?: string
  status?: string
  featured?: boolean
}): Promise<BlogListResponse> {
  const searchParams = new URLSearchParams()

  if (params?.page) searchParams.set("page", String(params.page))
  if (params?.limit) searchParams.set("limit", String(params.limit))
  if (params?.search) searchParams.set("search", params.search)
  if (params?.status) searchParams.set("status", params.status)
  if (params?.featured !== undefined) {
    searchParams.set("featured", String(params.featured))
  }

  const response = await fetch(`/api/admin/blogs?${searchParams.toString()}`)

  if (!response.ok) {
    throw new Error("Failed to fetch blog posts")
  }

  return response.json()
}

export async function getBlogPost(id: string): Promise<{ post: BlogPost }> {
  const response = await fetch(`/api/admin/blogs/${id}`)

  if (!response.ok) {
    throw new Error("Failed to fetch blog post")
  }

  return response.json()
}

export async function createBlogPost(payload: BlogPayload) {
  const response = await fetch("/api/admin/blogs", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error("Failed to create blog post")
  }

  return response.json()
}

export async function updateBlogPost(id: string, payload: BlogPayload) {
  const response = await fetch(`/api/admin/blogs/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error("Failed to update blog post")
  }

  return response.json()
}

export async function deleteBlogPost(id: string) {
  const response = await fetch(`/api/admin/blogs/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete blog post")
  }

  return response.json()
}