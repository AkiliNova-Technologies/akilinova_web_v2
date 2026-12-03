import { NextRequest, NextResponse } from "next/server"
import { BlogStatus } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import { requirePermission } from "@/lib/auth/require-permission"
import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

type Params = {
  params: Promise<{
    id: string
  }>
}

function mapBlogPost(post: unknown) {
  return {
    ...post,
    categories: post.categories.map((item: unknown) => item.category),
    author: post.author
      ? {
          ...post.author,
          socialLinks: {
            twitter: post.author.twitter,
            linkedin: post.author.linkedin,
            github: post.author.github,
          },
        }
      : null,
  }
}

export async function GET(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("blogs.view")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const post = await prisma.blogPost.findUnique({
      where: { id },
      include: {
        author: true,
        categories: {
          include: {
            category: true,
          },
        },
      },
    })

    if (!post) {
      return NextResponse.json(
        { message: "Blog post not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({ post: mapBlogPost(post) })
  } catch (error) {
    console.error("[BLOG_ID_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch blog post" },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("blogs.update")
  if (permission.response) return permission.response

  try {
    const { id } = await params
    const body = await request.json()

    const { categoryIds, ...data } = body

    const post = await prisma.blogPost.update({
      where: { id },
      data: {
        title: data.title,
        slug: data.slug,
        excerpt: data.excerpt,
        content: data.content,
        featuredImage: data.featuredImage || null,
        authorId: data.authorId || null,
        tags: data.tags || [],
        readTime: data.readTime || 1,
        isPublished: Boolean(data.isPublished),
        isFeatured: Boolean(data.isFeatured),
        allowComments: data.allowComments ?? true,
        seoTitle: data.seoTitle || null,
        metaDescription: data.metaDescription || null,
        metaKeywords: data.metaKeywords || [],
        canonicalUrl: data.canonicalUrl || null,
        status: (data.status || "DRAFT") as BlogStatus,
        scheduledAt: data.scheduledAt ? new Date(data.scheduledAt) : null,
        publishedAt: data.publishedAt ? new Date(data.publishedAt) : null,

        ...(Array.isArray(categoryIds)
          ? {
              categories: {
                deleteMany: {},
                create: categoryIds.map((categoryId: string) => ({
                  category: {
                    connect: { id: categoryId },
                  },
                })),
              },
            }
          : {}),
      },
      include: {
        author: true,
        categories: {
          include: {
            category: true,
          },
        },
      },
    })

    const admin = await getCurrentAdmin();
        
            await createActivityLog({
              userId: admin?.id,
              action: ActivityLogAction.UPDATED,
              module: "blogs",
              entityType: "BLOG_POST",
              entityId: post.id,
              description: `Blog post "${post.title}" was updated.`,
              metadata: {
                title: post.title,
              },
            });

    return NextResponse.json({
      message: "Blog post updated successfully",
      post: mapBlogPost(post),
    })
  } catch (error) {
    console.error("[BLOG_ID_PATCH]", error)

    return NextResponse.json(
      { message: "Failed to update blog post" },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  const permission = await requirePermission("blogs.delete")
  if (permission.response) return permission.response

  try {
    const { id } = await params

    const post = await prisma.blogPost.delete({
      where: { id },
    })

    const admin = await getCurrentAdmin();
    
        await createActivityLog({
          userId: admin?.id,
          action: ActivityLogAction.DELETED,
          module: "blogs",
          entityType: "BLOG_POST",
          entityId: post.id,
          description: `Blog post "${post.title}" was deleted.`,
          metadata: {
            title: post.title,
          },
        });

    return NextResponse.json({
      message: "Blog post deleted successfully",
      post,
    })
  } catch (error) {
    console.error("[BLOG_ID_DELETE]", error)

    return NextResponse.json(
      { message: "Failed to delete blog post" },
      { status: 500 }
    )
  }
}