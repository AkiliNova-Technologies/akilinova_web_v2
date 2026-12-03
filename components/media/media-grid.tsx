"use client";

import { 
  FileTextIcon, 
  ImageIcon, 
  Trash2Icon, 
  DownloadIcon, 
  EyeIcon,
  FileSpreadsheetIcon,
  FileArchiveIcon,
  VideoIcon,
  HeadphonesIcon
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { formatBytes } from "@/hooks/use-file-upload";

type MediaAsset = {
  id: string;
  name: string;
  fileName: string;
  url: string;
  mimeType: string;
  size: number;
  folder?: string | null;
  createdAt: string;
};

interface MediaGridProps {
  assets: MediaAsset[];
  loading?: boolean;
  onDelete?: (id: string) => Promise<void>;
}


function getCleanTypeLabel(mimeType: string): string {
  if (!mimeType) return "FILE";
  
  const type = mimeType.toLowerCase();
  if (type.includes("wordprocessingml.document") || type.includes("msword")) return "DOCX";
  if (type.includes("spreadsheetml.sheet") || type.includes("ms-excel")) return "EXCEL";
  if (type.includes("presentationml.presentation")) return "PPTX";
  if (type.includes("pdf")) return "PDF";
  if (type.includes("zip") || type.includes("x-rar")) return "ZIP";
  if (type.includes("json")) return "JSON";
  if (type.includes("javascript") || type.includes("typescript")) return "CODE";
  
  
  const parts = mimeType.split("/");
  return parts[1] ? parts[1].toUpperCase() : "FILE";
}

export function MediaGrid({
  assets,
  loading = false,
  onDelete,
}: MediaGridProps) {
  if (loading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="h-52 rounded-2xl" />
        ))}
      </div>
    );
  }

  if (assets.length === 0) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-muted">
          <ImageIcon className="size-6 text-muted-foreground" />
        </div>
        <h3 className="text-sm font-semibold">No media assets yet</h3>
        <p className="mt-1 max-w-sm text-sm text-muted-foreground">
          Upload images, documents, videos, or other files to start building
          your media library.
        </p>
      </div>
    );
  }

  // Dynamic selector helper to render contextual placeholder graphics for documents
  const renderDocumentPlaceholder = (mimeType: string) => {
    const type = mimeType.toLowerCase();
    
    if (type.includes("wordprocessingml") || type.includes("msword") || type.includes("pdf")) {
      return <FileTextIcon className="size-12 text-gray-400 stroke-[1.5]" />;
    }
    if (type.includes("spreadsheetml") || type.includes("excel")) {
      return <FileSpreadsheetIcon className="size-12 text-emerald-500 stroke-[1.5]" />;
    }
    if (type.includes("zip") || type.includes("rar") || type.includes("compressed")) {
      return <FileArchiveIcon className="size-12 text-amber-500 stroke-[1.5]" />;
    }
    if (type.startsWith("video/")) {
      return <VideoIcon className="size-12 text-purple-500 stroke-[1.5]" />;
    }
    if (type.startsWith("audio/")) {
      return <HeadphonesIcon className="size-12 text-pink-500 stroke-[1.5]" />;
    }
    
    return <FileTextIcon className="size-12 text-zinc-400 stroke-[1.5]" />;
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {assets.map((asset) => {
        const isImage = asset.mimeType.startsWith("image/");
        const cleanTypeLabel = getCleanTypeLabel(asset.mimeType);

        return (
          <Card key={asset.id} className="overflow-hidden rounded-2xl p-0 border bg-card group">
            <div className="relative h-64 max-h-64 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-center overflow-hidden">
              
              {/* Asset Preview Frame Layer */}
              {isImage ? (
                <img
                  src={asset.url}
                  alt={asset.name}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 transition-transform duration-300 group-hover:scale-105">
                  {renderDocumentPlaceholder(asset.mimeType)}
                  <span className="text-[10px] font-bold text-muted-foreground/60 tracking-wider">
                    {cleanTypeLabel}
                  </span>
                </div>
              )}

              {/* Top Meta Tag Info Badges */}
              <div className="absolute right-2 top-2 z-10">
                <Badge variant="secondary" className="text-[10px] backdrop-blur-md bg-background/80 shadow-xs font-medium">
                  {asset.folder || "general"}
                </Badge>
              </div>

              {/* Hover Actions Utility Panel Sheet Layer */}
              <div className="absolute inset-0 flex flex-col justify-between bg-black/60 p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 z-20">
                
                {/* File Title and Size Metadata */}
                <div className="text-white space-y-0.5">
                  <p className="truncate text-sm font-semibold select-all" title={asset.name}>
                    {asset.name}
                  </p>
                  <p className="text-xs text-zinc-300">
                    {formatBytes(asset.size)}
                  </p>
                </div>

                {/* Command Action Buttons Tray */}
                <div className="flex items-center justify-between gap-2">
                  <Badge className="text-[10px] tracking-wider bg-white text-primary border-none hover:bg-white">
                    {cleanTypeLabel}
                  </Badge>

                  <div className="flex items-center gap-1.5">
                    {/* View/Open Link Target Action Button */}
                    <Button
                      variant="secondary"
                      size="icon"
                      className="size-8 rounded-lg bg-white/10 text-white hover:bg-white/20 border-none"
                      asChild
                    >
                      <a href={asset.url} target="_blank" rel="noopener noreferrer">
                        <EyeIcon className="size-4" />
                      </a>
                    </Button>

                    {/* Download Trigger Button */}
                    <Button
                      variant="secondary"
                      size="icon"
                      className="size-8 rounded-lg bg-white/10 text-white hover:bg-white/20 border-none"
                      onClick={() => {
                        const link = document.createElement("a");
                        link.href = asset.url;
                        link.download = asset.name;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                    >
                      <DownloadIcon className="size-4" />
                    </Button>

                    {/* Delete Destructive Action Button */}
                    <Button
                      variant="secondary"
                      size="icon"
                      className="size-8 rounded-lg bg-destructive text-white hover:bg-destructive/90 border-none"
                      onClick={() => onDelete?.(asset.id)}
                    >
                      <Trash2Icon className="size-4" />
                    </Button>
                  </div>
                </div>

              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}