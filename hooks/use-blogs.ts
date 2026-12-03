"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import {
  createBlogPost,
  deleteBlogPost,
  getBlogPosts,
  updateBlogPost,
} from "@/lib/api/blogs"
import type { BlogListResponse, BlogPost } from "@/types/blog"

type BlogFilters = {
  page?: number
  limit?: number
  search?: string
  status?: string
  featured?: boolean
}

export function useBlogs(initialFilters: BlogFilters = {}) {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [pagination, setPagination] = useState<
    Omit<BlogListResponse, "data"> | null
  >(null)
  const [filters, setFilters] = useState<BlogFilters>({
    page: 1,
    limit: 10,
    ...initialFilters,
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const loadPosts = useCallback(async () => {
    try {
      setLoading(true)

      const response = await getBlogPosts(filters)

      setPosts(response.data)
      setPagination({
        page: response.page,
        limit: response.limit,
        total: response.total,
        totalPages: response.totalPages,
        hasNext: response.hasNext,
        hasPrev: response.hasPrev,
      })
    } catch (error) {
      console.error(error)
      toast.error("Failed to load blog posts")
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  const createPost = async (payload: Parameters<typeof createBlogPost>[0]) => {
    try {
      setSaving(true)
      await createBlogPost(payload)
      toast.success("Blog post created")
      await loadPosts()
      return true
    } catch (error) {
      console.error(error)
      toast.error("Failed to create blog post")
      return false
    } finally {
      setSaving(false)
    }
  }

  const updatePost = async (
    id: string,
    payload: Parameters<typeof updateBlogPost>[1]
  ) => {
    try {
      setSaving(true)
      await updateBlogPost(id, payload)
      toast.success("Blog post updated")
      await loadPosts()
      return true
    } catch (error) {
      console.error(error)
      toast.error("Failed to update blog post")
      return false
    } finally {
      setSaving(false)
    }
  }

  const removePost = async (id: string) => {
    try {
      await deleteBlogPost(id)
      toast.success("Blog post deleted")
      await loadPosts()
      return true
    } catch (error) {
      console.error(error)
      toast.error("Failed to delete blog post")
      return false
    }
  }

  return {
    posts,
    pagination,
    filters,
    loading,
    saving,
    setFilters,
    reload: loadPosts,
    createPost,
    updatePost,
    removePost,
  }
}