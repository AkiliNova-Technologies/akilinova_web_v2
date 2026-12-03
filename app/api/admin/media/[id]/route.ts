import { NextRequest, NextResponse } from "next/server";
import { createActivityLog } from "@/lib/activity-logs/create-activity-log";
import { getCurrentAdmin } from "@/lib/auth/get-current-admin";
import { requirePermission } from "@/lib/auth/require-permission";
import { prisma } from "@/lib/prisma";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { ActivityLogAction } from "@prisma/client";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function DELETE(request: NextRequest, { params }: Params) {
  const permission = await requirePermission("media.delete");
  if (permission.response) return permission.response;

  try {
    const admin = await getCurrentAdmin();
    const { id } = await params;

    
    const existingAsset = await prisma.mediaAsset.findUnique({
      where: { id },
    });

    if (!existingAsset) {
      return NextResponse.json(
        { message: "Media asset not found" },
        { status: 404 }
      );
    }

    
    const { error: storageError } = await supabaseAdmin.storage
      .from(existingAsset.bucket)
      .remove([existingAsset.path]);

    if (storageError) {
      console.warn(`[STORAGE_WARNING] File missing or failed to delete in Supabase: ${storageError.message}`);
    }

    
    const deletedAsset = await prisma.mediaAsset.delete({
      where: { id },
    });

    
    const ipAddress = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const userAgent = request.headers.get("user-agent") || "Unknown Browser";

    
    await createActivityLog({
      action: ActivityLogAction.DELETED,
      module: "media",
      entityType: "MediaAsset",
      entityId: deletedAsset.id,
      description: `Permanently removed media asset: ${deletedAsset.name}`,
      userId: admin?.id || null,
      metadata: {
      ipAddress, 
      userAgent, 
      },
    });

    return NextResponse.json({
      message: "Media asset permanently removed successfully",
      id: deletedAsset.id,
    });
  } catch (error) {
    console.error("[MEDIA_DELETE_FAILURE]", error);
    return NextResponse.json(
      {
        message: "Failed to delete media asset",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}