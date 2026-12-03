"use client"

import { useCallback, useEffect, useState } from "react"
import { toast } from "sonner"

import {
  createBlogCategory,
  deleteBlogCategory,
  getBlogCategories,
  updateBlogCategory,
  type BlogCategory,
} from "@/lib/api/blog-categories"

export function useBlogCategories() {
  const [categories, setCategories] = useState<BlogCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const loadCategories = useCallback(async () => {
    try {
      setLoading(true)
      const response = await getBlogCategories()
      setCategories(response.categories)
    } catch (error) {
      console.error(error)
      toast.error("Failed to load blog categories")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCategories()
  }, [loadCategories])

  const createCategory = async (payload: { name: string; slug: string }) => {
    try {
      setSaving(true)
      await createBlogCategory(payload)
      toast.success("Blog category created")
      await loadCategories()
      return true
    } catch (error) {
      console.error(error)
      toast.error("Failed to create blog category")
      return false
    } finally {
      setSaving(false)
    }
  }

  const updateCategory = async (
    id: string,
    payload: { name: string; slug: string }
  ) => {
    try {
      setSaving(true)
      await updateBlogCategory(id, payload)
      toast.success("Blog category updated")
      await loadCategories()
      return true
    } catch (error) {
      console.error(error)
      toast.error("Failed to update blog category")
      return false
    } finally {
      setSaving(false)
    }
  }

  const removeCategory = async (id: string) => {
    try {
      await deleteBlogCategory(id)
      toast.success("Blog category deleted")
      await loadCategories()
      return true
    } catch (error) {
      console.error(error)
      toast.error("Failed to delete blog category")
      return false
    }
  }

  return {
    categories,
    loading,
    saving,
    reload: loadCategories,
    createCategory,
    updateCategory,
    removeCategory,
  }
}