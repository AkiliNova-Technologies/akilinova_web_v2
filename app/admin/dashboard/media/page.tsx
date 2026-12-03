"use client";

import { MediaGrid } from "@/components/media/media-grid";
import { MediaUploadDialog } from "@/components/media/media-upload-dialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMedia } from "@/hooks/use-media";

export default function MediaPage() {
  const { assets, loading, uploading, uploadMedia, deleteMediaAsset } =
    useMedia();

  return (
    <div className="space-y-6 p-4 lg:p-6">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle className="text-2xl font-bold tracking-tight">
              Media Library
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Manage uploaded images, documents, and CMS assets.
            </p>
          </div>

            <MediaUploadDialog uploading={uploading} onUpload={uploadMedia} />
        </CardHeader>

        <CardContent className="space-y-6">
          <MediaGrid
            assets={assets}
            loading={loading}
            onDelete={deleteMediaAsset}
          />
        </CardContent>
      </Card>
    </div>
  );
}
