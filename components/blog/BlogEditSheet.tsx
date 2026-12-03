"use client"

import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet"
import { BlogForm, type BlogFormPayload } from "@/components/blog/BlogForm"
import type { BlogPost } from "@/types/blog"

interface BlogEditSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  blog: BlogPost
  onSubmit: (blog: BlogPost) => void | Promise<void>
}

export function BlogEditSheet({
  open,
  onOpenChange,
  blog,
  onSubmit,
}: BlogEditSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full p-0 sm:max-w-2xl">
        <BlogForm
          mode="edit"
          initialData={blog}
          title="Edit Blog Post"
          description="Update blog content, SEO, publishing, and media."
          submitLabel="Save Changes"
          onCancel={() => onOpenChange(false)}
          onSubmit={async (payload: BlogFormPayload) => {
            await onSubmit({
              ...blog,
              ...payload,
              categories: blog.categories.filter((category) =>
                payload.categoryIds.includes(category.id)
              ),
              updatedAt: new Date().toISOString(),
            })
          }}
        />
      </SheetContent>
    </Sheet>
  )
}