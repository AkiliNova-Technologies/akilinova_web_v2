"use client";

import { useState } from "react";
import {
  IconPlus,
  IconSearch,
  IconFilter,
  IconDownload,
  IconEdit,
  IconEye,
  IconTrash,
  IconClock,
  IconMessage,
  IconHeart,
  IconStarFilled,
  IconLayoutGrid,
  IconList,
  IconDotsVertical,
  IconChevronsLeft,
  IconChevronsRight,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import { Badge } from "@/components/ui/badge";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DataTable,
  type TableField,
  type TableAction,
} from "@/components/data-table";
import { SectionCards, type SectionCard } from "@/components/section-cards";
import { BlogCreateSheet } from "@/components/blog/BlogCreateSheet";
import { BlogEditSheet } from "@/components/blog/BlogEditSheet";
import { BlogViewSheet } from "@/components/blog/BlogViewSheet";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBlogs } from "@/hooks/use-blogs";
import type { BlogFormPayload } from "@/components/blog/BlogForm";
import type { BlogPost } from "@/types/blog";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import { BlogCategoriesSheet } from "@/components/blog/BlogCategoriesSheet"


type BlogGridViewProps = {
  blogs: BlogPost[]
  totalBlogs: number
  gridPage: number
  gridPageSize: number
  gridPageCount: number
  canPreviousGridPage: boolean
  canNextGridPage: boolean
  onSetGridPage: React.Dispatch<React.SetStateAction<number>>
  onSetGridPageSize: React.Dispatch<React.SetStateAction<number>>
  onView: (blog: BlogPost) => void
  onEdit: (blog: BlogPost) => void
  onTogglePublish: (blogId: string) => void
}



export default function BlogDashboardPage() {
  const {
    posts: blogs,
    loading,
    createPost,
    updatePost,
    removePost,
  } = useBlogs();
  
  
  
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isCategoriesSheetOpen, setIsCategoriesSheetOpen] = useState(false)
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

const [categoryFilter, setCategoryFilter] = useState("all");
const [searchQuery, setSearchQuery] = useState("");
const [statusFilter, setStatusFilter] = useState("all");
const [gridPage, setGridPage] = useState(0);
const [gridPageSize, setGridPageSize] = useState(8);


  // Filter blogs
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch =
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.author?.name?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "published" && blog.isPublished) ||
      (statusFilter === "draft" && !blog.isPublished);

    const matchesCategory =
      categoryFilter === "all" ||
      blog.categories.some((cat) => cat.slug === categoryFilter);

    return matchesSearch && matchesStatus && matchesCategory;
  });

    const paginatedGridBlogs = filteredBlogs.slice(
    gridPage * gridPageSize,
    gridPage * gridPageSize + gridPageSize,
  );

    const gridPageCount = Math.max(
    1,
    Math.ceil(filteredBlogs.length / gridPageSize),
  );

  const canPreviousGridPage = gridPage > 0;
  const canNextGridPage = gridPage < gridPageCount - 1;


  // Stats
  const stats = {
    total: blogs.length,
    published: blogs.filter((b) => b.isPublished).length,
    featured: blogs.filter((b) => b.isFeatured).length,
    draft: blogs.filter((b) => !b.isPublished).length,
    totalViews: blogs.reduce((sum, blog) => sum + blog.viewCount, 0),
    totalLikes: blogs.reduce((sum, blog) => sum + blog.likeCount, 0),
    totalComments: blogs.reduce((sum, blog) => sum + blog.commentCount, 0),
    averageReadTime:
      blogs.length > 0
        ? Math.round(
            blogs.reduce((sum, blog) => sum + blog.readTime, 0) / blogs.length,
          )
        : 0,
  };

  // Get unique categories
  const categories = Array.from(
    new Set(blogs.flatMap((blog) => blog.categories)),
  ).map((cat) => ({
    id: cat.id,
    name: cat.name,
    slug: cat.slug,
    count: blogs.filter((blog) => blog.categories.some((c) => c.id === cat.id))
      .length,
  }));

  // Section cards data
  const blogStatsCards: SectionCard[] = [
    {
      title: "Total Posts",
      value: stats.total,
      trend: {
        direction: "up",
        value: "+2",
        label: "This month",
      },
      icon: <IconEdit className="size-5" />,
      footer: {
        primary: `${stats.published} published, ${stats.draft} drafts`,
        secondary: "Keep up the momentum!",
      },
    },
    {
      title: "Total Views",
      value: stats.totalViews.toLocaleString(),
      trend: {
        direction: "up",
        value: "+15%",
        label: "From last month",
      },
      icon: <IconEye className="size-5" />,
      footer: {
        primary:
          stats.published > 0
            ? `${Math.round(stats.totalViews / stats.published).toLocaleString()} avg views per post`
            : "No published posts yet",
        secondary: "Engagement is growing",
      },
    },
    {
      title: "Engagement",
      value: `${stats.totalLikes}+`,
      trend: {
        direction: "up",
        value: "+23%",
        label: "More interactions",
      },
      icon: <IconHeart className="size-5" />,
      footer: {
        primary: `${stats.totalLikes} likes, ${stats.totalComments} comments`,
        secondary: "Readers are engaged",
      },
    },
    {
      title: "Avg. Read Time",
      value: `${stats.averageReadTime} min`,
      trend: {
        direction: "up",
        value: "+1 min",
        label: "Longer content",
      },
      icon: <IconClock className="size-5" />,
      footer: {
        primary: "In-depth content performing well",
        secondary: "Quality over quantity",
      },
    },
  ];


  const handleCreateBlog = async (payload: BlogFormPayload) => {
    const success = await createPost(payload);

    if (success) {
      setIsCreateDialogOpen(false);
    }
  };

  const handleEditBlog = async (updatedBlog: BlogPost) => {
    const success = await updatePost(updatedBlog.id, updatedBlog);

    if (success) {
      setIsEditDialogOpen(false);
      setSelectedBlog(null);
    }
  };

  const handleDeleteBlog = async (blogId: string) => {
    if (
      confirm(
        "Are you sure you want to delete this blog post? This action cannot be undone.",
      )
    ) {
      await removePost(blogId);
    }
  };

  const handleTogglePublish = async (blogId: string) => {
    const blog = blogs.find((item) => item.id === blogId);
    if (!blog) return;

    const nextPublished = !blog.isPublished;

    await updatePost(blogId, {
      isPublished: nextPublished,
      status: nextPublished ? "PUBLISHED" : "DRAFT",
      publishedAt: nextPublished ? new Date().toISOString() : null,
    });
  };

  const handleToggleFeatured = async (blogId: string) => {
    const blog = blogs.find((item) => item.id === blogId);
    if (!blog) return;

    await updatePost(blogId, {
      isFeatured: !blog.isFeatured,
    });
  };

  // Table fields configuration
  const blogFields: TableField<BlogPost>[] = [
    {
      key: "title",
      header: "Post",
      cell: (_, row) => (
        <div className="flex min-w-[320px] max-w-[360px] items-center gap-3">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border bg-muted">
            <Image
              src={row.featuredImage || "/placeholder-image.png"}
              alt={row.title}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>

          <div className="min-w-0">
            <p className="line-clamp-1 text-wrap font-semibold text-foreground">
              {row.title}
            </p>

            <p className="line-clamp-1 text-wrap max-w-[420px] text-sm text-muted-foreground">
              {row.excerpt}
            </p>

            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>{row.author?.name || "Unknown author"}</span>
              <span>•</span>
              <span>{row.readTime} min read</span>
              <span>•</span>
              <span>
                {row.publishedAt
                  ? new Date(row.publishedAt).toLocaleDateString()
                  : "Not published"}
              </span>
            </div>
          </div>
        </div>
      ),
      enableSorting: true,
    },
    {
      key: "categories",
      header: "Category",
      cell: (_, row) => (
        <div className="flex flex-wrap gap-1">
          {row.categories.slice(0, 2).map((cat) => (
            <Badge key={cat.id} variant="outline" className="rounded-full">
              {cat.name}
            </Badge>
          ))}

          {row.categories.length > 2 && (
            <Badge variant="secondary" className="rounded-full">
              +{row.categories.length - 2}
            </Badge>
          )}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      cell: (_, row) => (
        <div className="flex flex-col gap-1">
          <Badge
            variant="outline"
            className={
              row.isPublished
                ? "w-fit border-green-500/20 bg-green-500/10 text-green-700"
                : "w-fit border-muted bg-muted text-muted-foreground"
            }
          >
            {row.isPublished ? "Published" : "Draft"}
          </Badge>

          {row.isFeatured && (
            <span className="flex items-center gap-1 text-xs text-amber-600">
              <IconStarFilled className="size-3" />
              Featured
            </span>
          )}
        </div>
      ),
      align: "center",
      enableSorting: true,
    },
    {
      key: "engagement",
      header: "Engagement",
      cell: (_, row) => (
        <div className="space-y-1 text-sm">
          <p>{row.viewCount.toLocaleString()} views</p>
          <p className="text-xs text-muted-foreground">
            {row.likeCount} likes • {row.commentCount} comments
          </p>
        </div>
      ),
      align: "center",
    },
    {
      key: "tags",
      header: "Tags",
      cell: (_, row) => (
        <div className="flex max-w-[220px] flex-wrap gap-1">
          {row.tags.slice(0, 2).map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="rounded-full text-xs"
            >
              {tag}
            </Badge>
          ))}

          {row.tags.length > 2 && (
            <Badge variant="secondary" className="rounded-full text-xs">
              +{row.tags.length - 2}
            </Badge>
          )}
        </div>
      ),
    },
  ];

  // Table actions configuration
  const blogActions: TableAction<BlogPost>[] = [
    {
      type: "custom",
      label: "Actions",
      icon: <IconDotsVertical className="size-4" />,
      onClick: () => {},
      render: (blog) => (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={(e) => e.stopPropagation()}
              className="size-8"
            >
              <IconDotsVertical size={16} />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            className="w-48"
            onClick={(e) => e.stopPropagation()}
          >
            <DropdownMenuItem
              onClick={() => {
                setSelectedBlog(blog);
                setIsViewDialogOpen(true);
              }}
            >
              <IconEye size={14} />
              View Post
            </DropdownMenuItem>

            <DropdownMenuItem
              onClick={() => {
                setSelectedBlog(blog);
                setIsEditDialogOpen(true);
              }}
            >
              <IconEdit size={14} />
              Edit Post
            </DropdownMenuItem>

            <DropdownMenuItem onClick={() => handleTogglePublish(blog.id)}>
              {blog.isPublished ? "Unpublish" : "Publish"}
            </DropdownMenuItem>

            <DropdownMenuItem onClick={() => handleToggleFeatured(blog.id)}>
              {blog.isFeatured ? "Remove Featured" : "Make Featured"}
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => handleDeleteBlog(blog.id)}
            >
              <IconTrash size={14} />
              Delete Post
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
    },
  ];







  return (
    <>
      <div className="flex flex-1 flex-col bg-white!">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 p-4 md:gap-6 md:p-6">
            <Card>
              {/* Section Cards */}
              <div className="px-4 lg:px-6">
                <SectionCards cards={blogStatsCards} layout="1x4" />
              </div>

              {/* Blog Table Section */}
              <div className="px-4 lg:px-6">
                <div className="bg-white rounded-lg border border-gray-200">
                  {/* Header */}
                  <div className="p-6 border-b border-gray-200">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h2 className="text-2xl font-semibold text-gray-900">
                          Blog Posts
                        </h2>
                        <p className="text-sm text-gray-500 mt-1">
                          Manage your blog content, analytics, and engagement
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Tabs
                          value={viewMode}
                          onValueChange={(v) => setViewMode(v as "list" | "grid")}
                        >
                          <TabsList>
                            <TabsTrigger value="list">
                              <IconList size={18} />
                              <span className="hidden sm:inline ml-2">
                                List
                              </span>
                            </TabsTrigger>
                            <TabsTrigger value="grid">
                              <IconLayoutGrid size={18} />
                              <span className="hidden sm:inline ml-2">
                                Grid
                              </span>
                            </TabsTrigger>
                          </TabsList>
                        </Tabs>
                        <Button
  variant="outline"
  onClick={() => setIsCategoriesSheetOpen(true)}
>
  <IconPlus size={18} />
  Categories
</Button>
                        <Button
                          onClick={() => setIsCreateDialogOpen(true)}
                          className="bg-primary"
                        >
                          <IconPlus size={20} />
                          New Post
                        </Button>
                      </div>
                    </div>

                    {/* Filters */}
                    <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                      <div className="relative flex-1 max-w-md">
                        <IconSearch
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                          size={20}
                        />
                        <Input
                          placeholder="Search posts, authors, or keywords..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="pl-10"
                        />
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <Select
                          value={statusFilter}
                          onValueChange={setStatusFilter}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="published">Published</SelectItem>
                            <SelectItem value="draft">Draft</SelectItem>
                          </SelectContent>
                        </Select>

                        <Select
                          value={categoryFilter}
                          onValueChange={setCategoryFilter}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="all">All Categories</SelectItem>
                            {categories.map((cat) => (
                              <SelectItem key={cat.id} value={cat.slug}>
                                {cat.name} ({cat.count})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>

                        <Select defaultValue="newest">
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Sort by" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="newest">Newest First</SelectItem>
                            <SelectItem value="oldest">Oldest First</SelectItem>
                            <SelectItem value="views">Most Views</SelectItem>
                            <SelectItem value="likes">Most Likes</SelectItem>
                          </SelectContent>
                        </Select>

                        <Button variant="outline" size="sm">
                          <IconFilter size={18} />
                          More Filters
                        </Button>

                        <Button variant="outline" size="sm">
                          <IconDownload size={18} />
                          Export
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    {viewMode === "list" ? (
                      <DataTable
                        data={filteredBlogs}
                        fields={blogFields}
                        actions={blogActions}
                        loading={loading}
                        enableSelection={true}
                        enablePagination={true}
                        pageSize={10}
                        onRowClick={(blog) => {
                          setSelectedBlog(blog);
                          setIsViewDialogOpen(true);
                        }}
                      />
                    ) : (
                      <BlogGridView
  blogs={paginatedGridBlogs}
  totalBlogs={filteredBlogs.length}
  gridPage={gridPage}
  gridPageSize={gridPageSize}
  gridPageCount={gridPageCount}
  canPreviousGridPage={canPreviousGridPage}
  canNextGridPage={canNextGridPage}
  onSetGridPage={setGridPage}
  onSetGridPageSize={setGridPageSize}
  onView={(blog) => {
    setSelectedBlog(blog)
    setIsViewDialogOpen(true)
  }}
  onEdit={(blog) => {
    setSelectedBlog(blog)
    setIsEditDialogOpen(true)
  }}
  onTogglePublish={handleTogglePublish}
/>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <BlogCategoriesSheet
  open={isCategoriesSheetOpen}
  onOpenChange={setIsCategoriesSheetOpen}
/>

      <BlogCreateSheet
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onSubmit={handleCreateBlog}
      />

      {selectedBlog && (
        <>
          <BlogEditSheet
            open={isEditDialogOpen}
            onOpenChange={setIsEditDialogOpen}
            blog={selectedBlog}
            onSubmit={handleEditBlog}
          />
          <BlogViewSheet
            open={isViewDialogOpen}
            onOpenChange={setIsViewDialogOpen}
            blog={selectedBlog}
          />
        </>
      )}
    </>
  );
}

  // Grid View Component
  function BlogGridView({
  blogs,
  totalBlogs,
  gridPage,
  gridPageSize,
  gridPageCount,
  canPreviousGridPage,
  canNextGridPage,
  onSetGridPage,
  onSetGridPageSize,
  onView,
  onEdit,
  onTogglePublish,
}: BlogGridViewProps) {

const getStatusColor = (isPublished: boolean, isFeatured: boolean) => {
    if (isFeatured)
      return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
    if (isPublished)
      return "bg-green-500/10 text-green-600 border-green-500/20";
    return "bg-gray-500/10 text-gray-600 border-gray-500/20";
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {blogs.map((blog) => {
          const statusLabel = blog.isFeatured
            ? "Featured"
            : blog.isPublished
              ? "Published"
              : "Draft";

          return (
            <Card
              key={blog.id}
              className="group overflow-hidden gap-0 rounded-2xl border-border/70 bg-card p-0 transition-all hover:shadow-sm"
            >
              <div className="relative h-44 overflow-hidden bg-muted">
                <Image
                  src={blog.featuredImage || "/placeholder-image.png"}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

                <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                  <Badge
                    variant="outline"
                    className={`${getStatusColor(
                      blog.isPublished,
                      blog.isFeatured,
                    )} border-white/20 bg-background/90 backdrop-blur-sm`}
                  >
                    {statusLabel}
                  </Badge>
                </div>

                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-white/85">
                    <span className="flex items-center gap-1">
                      <IconClock size={13} />
                      {blog.readTime} min
                    </span>

                    <span>
                      {blog.publishedAt
                        ? new Date(blog.publishedAt).toLocaleDateString()
                        : "Not published"}
                    </span>
                  </div>
                </div>
              </div>

              <CardContent className="space-y-4 p-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {blog.categories.slice(0, 2).map((cat) => (
                      <Badge
                        key={cat.id}
                        variant="secondary"
                        className="rounded-full px-2.5 text-[11px]"
                      >
                        {cat.name}
                      </Badge>
                    ))}

                    {blog.categories.length > 2 && (
                      <Badge
                        variant="secondary"
                        className="rounded-full px-2.5 text-[11px]"
                      >
                        +{blog.categories.length - 2}
                      </Badge>
                    )}
                  </div>

                  <h3 className="line-clamp-2 min-h-11 text-sm font-semibold leading-5 text-foreground transition-colors group-hover:text-primary">
                    {blog.title}
                  </h3>

                  <p className="line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl bg-muted/40 p-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {blog.author?.name?.charAt(0) || "A"}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-foreground">
                        {blog.author?.name || "Unknown author"}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {blog.author?.role || "Author"}
                      </p>
                    </div>
                  </div>

                  {blog.isFeatured && (
                    <Badge
                      variant="outline"
                      className="rounded-full text-[11px]"
                    >
                      Featured
                    </Badge>
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-xl border bg-background p-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-center gap-1">
                    <IconEye size={13} />
                    <span>{blog.viewCount.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-center gap-1 border-x">
                    <IconHeart size={13} />
                    <span>{blog.likeCount}</span>
                  </div>

                  <div className="flex items-center justify-center gap-1">
                    <IconMessage size={13} />
                    <span>{blog.commentCount}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      onView(blog);
                    }}
                  >
                    <IconEye size={15} />
                    View
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => {
                      onEdit(blog);
                    }}
                  >
                    <IconEdit size={15} />
                    Edit
                  </Button>

                  <Button
                    type="button"
                    variant={blog.isPublished ? "secondary" : "default"}
                    size="sm"
                    onClick={() => onTogglePublish(blog.id)}
                  >
                    {blog.isPublished ? "Unpublish" : "Publish"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {totalBlogs > 0 && (
        <div className="flex items-center justify-between rounded-lg border bg-background px-4 py-3">
          <div className="hidden flex-1 text-sm text-muted-foreground lg:flex">
            Showing {gridPage * gridPageSize + 1}-
            {Math.min((gridPage + 1) * gridPageSize, totalBlogs)} of{" "}
            {totalBlogs} posts
          </div>

          <div className="flex w-full items-center gap-8 lg:w-fit">
            <div className="hidden items-center gap-2 lg:flex">
              <Label
                htmlFor="grid-rows-per-page"
                className="text-sm font-medium"
              >
                Posts per page
              </Label>

              <Select
                value={`${gridPageSize}`}
                onValueChange={(value) => {
                  onSetGridPageSize(Number(value));
onSetGridPage(0);
                }}
              >
                <SelectTrigger className="w-20" id="grid-rows-per-page">
                  <SelectValue placeholder={gridPageSize} />
                </SelectTrigger>

                <SelectContent side="top">
                  {[8, 12, 16, 24].map((pageSize) => (
                    <SelectItem key={pageSize} value={`${pageSize}`}>
                      {pageSize}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex w-fit items-center justify-center text-sm font-medium">
              Page {gridPage + 1} of {gridPageCount}
            </div>

            <div className="ml-auto flex items-center gap-2 lg:ml-0">
              <Button
                variant="outline"
                className="hidden h-8 w-8 p-0 lg:flex"
                onClick={() => onSetGridPage(0)}
                disabled={!canPreviousGridPage}
              >
                <span className="sr-only">Go to first page</span>
                <IconChevronsLeft size={16} />
              </Button>

              <Button
                variant="outline"
                className="size-8"
                size="icon"
                onClick={() => onSetGridPage((page) => Math.max(0, page - 1))}
                disabled={!canPreviousGridPage}
              >
                <span className="sr-only">Go to previous page</span>
                <IconChevronLeft size={16} />
              </Button>

              <Button
                variant="outline"
                className="size-8"
                size="icon"
                onClick={() =>
                  onSetGridPage((page) => Math.min(gridPageCount - 1, page + 1))
                }
                disabled={!canNextGridPage}
              >
                <span className="sr-only">Go to next page</span>
                <IconChevronRight size={16} />
              </Button>

              <Button
                variant="outline"
                className="hidden size-8 lg:flex"
                size="icon"
                onClick={() => onSetGridPage(gridPageCount - 1)}
                disabled={!canNextGridPage}
              >
                <span className="sr-only">Go to last page</span>
                <IconChevronsRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
)};
