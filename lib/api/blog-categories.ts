export type BlogCategory = {
  id: string
  name: string
  slug: string
  _count?: {
    posts: number
  }
}

type BlogCategoryPayload = {
  name: string
  slug: string
}

export async function getBlogCategories(): Promise<{
  categories: BlogCategory[]
}> {
  const response = await fetch("/api/admin/blog-categories")

  if (!response.ok) {
    throw new Error("Failed to fetch blog categories")
  }

  return response.json()
}

export async function createBlogCategory(payload: BlogCategoryPayload) {
  const response = await fetch("/api/admin/blog-categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error("Failed to create blog category")
  }

  return response.json()
}

export async function updateBlogCategory(
  id: string,
  payload: BlogCategoryPayload
) {
  const response = await fetch(`/api/admin/blog-categories/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error("Failed to update blog category")
  }

  return response.json()
}

export async function deleteBlogCategory(id: string) {
  const response = await fetch(`/api/admin/blog-categories/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete blog category")
  }

  return response.json()
}