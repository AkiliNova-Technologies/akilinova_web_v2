"use client";

import {
  IconExternalLink,
  IconCalendar,
  IconUser,
  IconClock,
  IconEye,
  IconHeart,
  IconMessage,
  IconStar,
  IconCode,
  IconTag,
  IconShare2,
  IconTrendingUp,
} from "@tabler/icons-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Button from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { BlogPost } from "@/types/blog";
import Image from "next/image";

interface BlogViewSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  blog: BlogPost;
  onEdit?: () => void;
}

export function BlogViewSheet({
  open,
  onOpenChange,
  blog,
  onEdit,
}: BlogViewSheetProps) {
  const formatDate = (dateString?: string | null) => {
    if (!dateString) return "Not set";

    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const statusLabel = blog.isFeatured
    ? "Featured"
    : blog.isPublished
      ? "Published"
      : "Draft";

  const statusClass = blog.isFeatured
    ? "border-amber-500/20 bg-amber-500/10 text-amber-700"
    : blog.isPublished
      ? "border-green-500/20 bg-green-500/10 text-green-700"
      : "border-muted bg-muted text-muted-foreground";

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: blog.title,
        text: blog.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full p-0 sm:max-w-3xl gap-0">
        <SheetHeader className="border-b px-6 py-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline" className={statusClass}>
                {blog.isFeatured && <IconStar size={13} className="mr-1" />}
                {statusLabel}
              </Badge>

              <Badge variant="secondary" className="rounded-full">
                {blog.readTime} min read
              </Badge>
            </div>

            <div>
              <SheetTitle className="line-clamp-2 text-2xl font-bold tracking-tight">
                {blog.title}
              </SheetTitle>

              <SheetDescription className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                {blog.excerpt}
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <ScrollArea className="h-[calc(100vh-170px)] pb-6">
          <div className="space-y-5 p-6">
            {blog.featuredImage && (
              <div className="relative h-64 overflow-hidden rounded-2xl border bg-muted">
                <Image
                  src={blog.featuredImage}
                  alt={blog.title}
                  fill
                  sizes="768px"
                  className="object-cover"
                />
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-4">
              {[
                {
                  label: "Views",
                  value: blog.viewCount.toLocaleString(),
                  icon: IconEye,
                },
                {
                  label: "Likes",
                  value: blog.likeCount,
                  icon: IconHeart,
                },
                {
                  label: "Comments",
                  value: blog.commentCount,
                  icon: IconMessage,
                },
                {
                  label: "Read Time",
                  value: `${blog.readTime} min`,
                  icon: IconClock,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <Card key={item.label} className="rounded-2xl p-0">
                    <CardContent className="flex items-center gap-3 p-4">
                      <div className="flex size-10 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                        <Icon size={18} />
                      </div>

                      <div>
                        <p className="text-xs text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold">{item.value}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            <Card className="rounded-2xl p-0">
              <CardContent className="space-y-5 p-5">
                <div className="flex items-center gap-4">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-base font-bold text-primary">
                    {blog.author?.name?.charAt(0) || "A"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {blog.author?.name || "Unknown author"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {blog.author?.role || "Author"}
                    </p>
                  </div>
                </div>

                <Separator />

                <div className="grid gap-4 text-sm sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Published</p>
                    <p className="font-medium">
                      {formatDate(blog.publishedAt)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Updated</p>
                    <p className="font-medium">{formatDate(blog.updatedAt)}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Slug</p>
                    <p className="truncate font-medium">{blog.slug}</p>
                  </div>

                  <div>
                    <p className="text-xs text-muted-foreground">Post ID</p>
                    <p className="truncate font-medium">{blog.id}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-2xl space-y-4 py-4 gap-0">
              <CardHeader className="">
                <CardTitle className="text-base">Classification</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <p className="mb-2 text-xs font-medium text-muted-foreground">
                    Categories
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {blog.categories.map((category) => (
                      <Badge key={category.id} variant="secondary">
                        {category.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                {blog.tags?.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                      Tags
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {blog.tags.map((tag) => (
                        <Badge key={tag} variant="outline">
                          #{tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="overflow-hidden rounded-2xl">
              <CardHeader>
                <CardTitle>Live Preview</CardTitle>
              </CardHeader>

              <CardContent>
                <div className="overflow-hidden rounded-xl border bg-background">
                  <div className="border-b bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
                    https://akilinovatech.com/blog/{blog.slug}
                  </div>

                  <div className="max-h-[600px] overflow-y-auto p-8">
                    <article
                      className="prose max-w-none dark:prose-invert"
                      dangerouslySetInnerHTML={{
                        __html: blog.content,
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {(blog.metaDescription || blog.metaKeywords?.length) && (
              <Card className="rounded-2xl space-y-4 py-4 gap-0">
                <CardHeader className="">
                  <CardTitle className="text-base">SEO Details</CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  {blog.metaDescription && (
                    <div>
                      <p className="mb-1 text-xs font-medium text-gray-700">
                        Meta Description
                      </p>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {blog.metaDescription}
                      </p>
                    </div>
                  )}

                  {!!blog.metaKeywords?.length && (
                    <div>
                      <p className="mb-2 text-xs font-medium text-gray-700">
                        Keywords
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {blog.metaKeywords.map((keyword) => (
                          <Badge key={keyword} variant="outline">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </ScrollArea>

        <SheetFooter className="border-t px-6 py-4">
          <div className="flex w-full items-center justify-between gap-3">
            <Button type="button" variant="outline" onClick={handleShare}>
              <IconShare2 size={16} />
              Share
            </Button>

            <div className="flex items-center gap-2">
              {blog.isPublished && (
                <Button asChild variant="outline">
                  <a href={`/blog/${blog.slug}`} target="_blank">
                    <IconExternalLink size={16} />
                    View Live
                  </a>
                </Button>
              )}

              {onEdit && (
                <Button type="button" onClick={onEdit}>
                  Edit Post
                </Button>
              )}
            </div>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
