import { NextRequest, NextResponse } from "next/server"
import { BlogStatus } from "@prisma/client"

import { prisma } from "@/lib/prisma"
import { requirePermission } from "@/lib/auth/require-permission"
import { ActivityLogAction } from "@prisma/client";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";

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

export async function GET(request: NextRequest) {
  const permission = await requirePermission("blogs.view")
  if (permission.response) return permission.response

  try {
    const { searchParams } = new URL(request.url)

    const page = Number(searchParams.get("page") || 1)
    const limit = Number(searchParams.get("limit") || 10)
    const search = searchParams.get("search") || ""
    const status = searchParams.get("status")
    const featured = searchParams.get("featured")

    const skip = (page - 1) * limit

    const where: unknown = {
      AND: [
        search
          ? {
              OR: [
                { title: { contains: search, mode: "insensitive" } },
                { excerpt: { contains: search, mode: "insensitive" } },
                { content: { contains: search, mode: "insensitive" } },
              ],
            }
          : {},
        status ? { status: status as BlogStatus } : {},
        featured ? { isFeatured: featured === "true" } : {},
      ],
    }

    const [posts, total] = await Promise.all([
      prisma.blogPost.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: "desc" },
        include: {
          author: true,
          categories: {
            include: {
              category: true,
            },
          },
        },
      }),
      prisma.blogPost.count({ where }),
    ])

    const totalPages = Math.ceil(total / limit)

    return NextResponse.json({
      data: posts.map(mapBlogPost),
      page,
      limit,
      total,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
    })
  } catch (error) {
    console.error("[BLOGS_GET]", error)

    return NextResponse.json(
      { message: "Failed to fetch blog posts" },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("blogs.create")
  if (permission.response) return permission.response

  try {
    const body = await request.json()

    const {
      title,
      slug,
      excerpt,
      content,
      featuredImage,
      authorId,
      categoryIds = [],
      tags = [],
      readTime,
      isPublished,
      isFeatured,
      allowComments,
      seoTitle,
      metaDescription,
      metaKeywords = [],
      canonicalUrl,
      status,
      scheduledAt,
      publishedAt,
    } = body

    if (!title || !slug || !excerpt || !content) {
      return NextResponse.json(
        { message: "Title, slug, excerpt, and content are required" },
        { status: 400 }
      )
    }

    const post = await prisma.blogPost.create({
      data: {
        title,
        slug,
        excerpt,
        content,
        featuredImage: featuredImage || null,
        authorId: authorId || null,
        tags,
        readTime: readTime || 1,
        isPublished: Boolean(isPublished),
        isFeatured: Boolean(isFeatured),
        allowComments: allowComments ?? true,
        seoTitle: seoTitle || null,
        metaDescription: metaDescription || null,
        metaKeywords,
        canonicalUrl: canonicalUrl || null,
        status: status || "DRAFT",
        scheduledAt: scheduledAt ? new Date(scheduledAt) : null,
        publishedAt: publishedAt ? new Date(publishedAt) : null,
        categories: {
          create: categoryIds.map((categoryId: string) => ({
            category: {
              connect: { id: categoryId },
            },
          })),
        },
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
          action: ActivityLogAction.CREATED,
          module: "blogs",
          entityType: "BLOG_POST",
          entityId: post.id,
          description: `Blog post "${post.title}" was created.`,
          metadata: {
            title: post.title,
          },
        });

    return NextResponse.json(
      {
        message: "Blog post created successfully",
        post: mapBlogPost(post),
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("[BLOGS_POST]", error)

    return NextResponse.json(
      { message: "Failed to create blog post" },
      { status: 500 }
    )
  }
}