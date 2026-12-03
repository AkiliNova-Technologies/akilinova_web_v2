import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadMediaToSupabase } from "@/lib/media/upload-media";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";
import { requirePermission } from "@/lib/auth/require-permission";

export async function GET(request: NextRequest) {
  const permission = await requirePermission("media.view");
  if (permission.response) return permission.response;

  try {
    const { searchParams } = new URL(request.url);

    const search = searchParams.get("search")?.trim() || "";
    const folder = searchParams.get("folder")?.trim() || "";
    const mimeType = searchParams.get("mimeType")?.trim() || "";

    const page = Number(searchParams.get("page") || 1);
    const limit = Number(searchParams.get("limit") || 24);

    const safePage = Number.isFinite(page) && page > 0 ? page : 1;
    const safeLimit =
      Number.isFinite(limit) && limit > 0 && limit <= 100 ? limit : 24;

    const skip = (safePage - 1) * safeLimit;

    const where = {
      AND: [
        search
          ? {
              OR: [
                { name: { contains: search, mode: "insensitive" as const } },
                {
                  fileName: {
                    contains: search,
                    mode: "insensitive" as const,
                  },
                },
                {
                  altText: {
                    contains: search,
                    mode: "insensitive" as const,
                  },
                },
                {
                  caption: {
                    contains: search,
                    mode: "insensitive" as const,
                  },
                },
              ],
            }
          : {},
        folder ? { folder } : {},
        mimeType ? { mimeType: { contains: mimeType } } : {},
      ],
    };

    const [assets, total] = await Promise.all([
      prisma.mediaAsset.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: safeLimit,
        include: {
          uploadedBy: {
            select: {
              id: true,
              name: true,
              email: true,
              avatar: true,
            },
          },
        },
      }),

      prisma.mediaAsset.count({ where }),
    ]);

    return NextResponse.json({
      assets,
      pagination: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.ceil(total / safeLimit),
        hasNextPage: skip + assets.length < total,
        hasPreviousPage: safePage > 1,
      },
    });
  } catch (error) {
    console.error("[MEDIA_GET]", error);

    return NextResponse.json(
      {
        message: "Failed to fetch media assets",
        error:
          process.env.NODE_ENV === "development" && error instanceof Error
            ? error.message
            : undefined,
      },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  const permission = await requirePermission("media.create");
  if (permission.response) return permission.response;

  try {
    const admin = await getCurrentAdmin();
    const formData = await request.formData();

    const file = formData.get("file") as File | null;
    const folder = String(formData.get("folder") || "general");
    const altText = String(formData.get("altText") || "");
    const caption = String(formData.get("caption") || "");

    if (!file) {
      return NextResponse.json(
        { message: "File is required" },
        { status: 400 },
      );
    }

    const uploaded = await uploadMediaToSupabase({ file, folder });

    const asset = await prisma.mediaAsset.create({
      data: {
        name: file.name,
        fileName: uploaded.fileName,
        url: uploaded.url,
        path: uploaded.path,
        bucket: uploaded.bucket,
        mimeType: file.type,
        size: file.size,
        folder,
        altText: altText || null,
        caption: caption || null,
        uploadedById: admin?.id || null,
      },
    });

    return NextResponse.json(
      {
        message: "Media uploaded successfully",
        asset,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[MEDIA_UPLOAD]", error);

    return NextResponse.json(
      {
        message: "Failed to upload media",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
