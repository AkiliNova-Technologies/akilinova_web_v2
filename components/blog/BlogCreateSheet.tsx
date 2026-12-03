"use client"

import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet"
import { BlogForm, type BlogFormPayload } from "@/components/blog/BlogForm"

interface BlogCreateSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (blog: BlogFormPayload) => void | Promise<void>
}

export function BlogCreateSheet({
  open,
  onOpenChange,
  onSubmit,
}: BlogCreateSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full p-0 sm:max-w-2xl">
        <BlogForm
          mode="create"
          title="Create Blog Post"
          description="Create a new blog post with SEO optimization and rich content."
          submitLabel="Create Post"
          onCancel={() => onOpenChange(false)}
          onSubmit={onSubmit}
        />
      </SheetContent>
    </Sheet>
  )
}