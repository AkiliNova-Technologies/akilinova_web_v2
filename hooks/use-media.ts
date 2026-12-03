"use client";

import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import {
  deleteMediaAsset as apiDeleteMediaAsset,
  getMediaAssets as apiGetMediaAssets,
  uploadMedia as apiUploadMedia,
} from "@/lib/api/media";

export type MediaAsset = {
  id: string;
  name: string;
  fileName: string;
  url: string;
  mimeType: string;
  size: number;
  folder?: string | null;
  createdAt: string;
};

export function useMedia() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAssets = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await apiGetMediaAssets();
      setAssets(data.assets || []);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to load media assets";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const uploadMedia = useCallback(
    async (file: File, folder = "general") => {
      try {
        setUploading(true);
        setError(null);

        await apiUploadMedia(file, folder);

        await loadAssets();
        toast.success(`${file.name} uploaded successfully`);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "Failed to upload media";

        setError(message);
        toast.error(message);
        throw error;
      } finally {
        setUploading(false);
      }
    },
    [loadAssets],
  );

  const deleteMediaAsset = useCallback(
    async (id: string) => {
      const targetAsset = assets.find((a) => a.id === id);
      const displayName = targetAsset ? targetAsset.name : "Asset";

      const previousAssets = [...assets];

      try {
        setAssets((prev) => prev.filter((asset) => asset.id !== id));

        await apiDeleteMediaAsset(id);
        toast.success(`${displayName} deleted successfully`);
      } catch (error) {
        setAssets(previousAssets);

        const message =
          error instanceof Error ? error.message : "Failed to delete media";
        setError(message);
        toast.error(message);
      }
    },
    [assets],
  );

  useEffect(() => {
    loadAssets();
  }, [loadAssets]);

  return {
    assets,
    loading,
    uploading,
    error,
    loadAssets,
    uploadMedia,
    deleteMediaAsset,
  };
}
