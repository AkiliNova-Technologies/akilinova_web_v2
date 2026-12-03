"use client"

import { useState } from "react"
import {
  IconEdit,
  IconPlus,
  IconRefresh,
  IconTrash,
  IconX,
} from "@tabler/icons-react"

import Button from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { useBlogCategories } from "@/hooks/use-blog-categories"

interface BlogCategoriesSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

export function BlogCategoriesSheet({
  open,
  onOpenChange,
}: BlogCategoriesSheetProps) {
  const {
    categories,
    loading,
    saving,
    reload,
    createCategory,
    updateCategory,
    removeCategory,
  } = useBlogCategories()

  const [name, setName] = useState("")
  const [slug, setSlug] = useState("")
  const [editingId, setEditingId] = useState<string | null>(null)

  const resetForm = () => {
    setName("")
    setSlug("")
    setEditingId(null)
  }

  const handleSubmit = async () => {
    if (!name.trim()) return

    const payload = {
      name: name.trim(),
      slug: slug.trim() || createSlug(name),
    }

    const success = editingId
      ? await updateCategory(editingId, payload)
      : await createCategory(payload)

    if (success) resetForm()
  }

  const handleEdit = (category: {
    id: string
    name: string
    slug: string
  }) => {
    setEditingId(category.id)
    setName(category.name)
    setSlug(category.slug)
  }

  const handleDelete = async (id: string) => {
    if (
      confirm(
        "Delete this category? Posts linked to it will lose this category."
      )
    ) {
      await removeCategory(id)
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full p-0 sm:max-w-xl gap-0">
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle>Blog Categories</SheetTitle>
          <SheetDescription>
            Create, update, and manage blog categories without leaving this page.
          </SheetDescription>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-170px)] py-0">
          <div className="space-y-5 p-6">
            <Card className="rounded-2xl p-0">
              <CardContent className="space-y-4 p-4">
                <div>
                  <h3 className="font-semibold">
                    {editingId ? "Update Category" : "New Category"}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Categories help organize posts across the blog.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category-name">Name</Label>
                  <Input
                    id="category-name"
                    value={name}
                    onChange={(event) => {
                      setName(event.target.value)
                      if (!editingId) {
                        setSlug(createSlug(event.target.value))
                      }
                    }}
                    placeholder="Web Development"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category-slug">Slug</Label>
                  <Input
                    id="category-slug"
                    value={slug}
                    onChange={(event) => setSlug(createSlug(event.target.value))}
                    placeholder="web-development"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={saving || !name.trim()}
                  >
                    <IconPlus size={16} />
                    {editingId ? "Save Changes" : "Create Category"}
                  </Button>

                  {editingId && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={resetForm}
                    >
                      <IconX size={16} />
                      Cancel Edit
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">Existing Categories</h3>
                <p className="text-sm text-muted-foreground">
                  {categories.length} categories found.
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={reload}
                disabled={loading}
              >
                <IconRefresh size={16} />
                Refresh
              </Button>
            </div>

            <div className="space-y-3">
              {loading ? (
                <div className="rounded-2xl border p-6 text-center text-sm text-muted-foreground">
                  Loading categories...
                </div>
              ) : categories.length === 0 ? (
                <div className="rounded-2xl border border-dashed p-6 text-center">
                  <p className="text-sm font-medium">No categories yet</p>
                  <p className="text-xs text-muted-foreground">
                    Create your first category above.
                  </p>
                </div>
              ) : (
                categories.map((category) => (
                  <Card key={category.id} className="rounded-2xl p-0 gap-0">
                    <CardContent className="flex items-center justify-between gap-4 p-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate font-medium">
                            {category.name}
                          </p>

                          <Badge variant="secondary" className="rounded-full">
                            {category._count?.posts || 0} posts
                          </Badge>
                        </div>

                        <p className="truncate text-sm text-muted-foreground">
                          /{category.slug}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => handleEdit(category)}
                        >
                          <IconEdit size={16} />
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={() => handleDelete(category.id)}
                        >
                          <IconTrash size={16} className="text-destructive" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </ScrollArea>

        <SheetFooter className="border-t px-6 py-4">
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}