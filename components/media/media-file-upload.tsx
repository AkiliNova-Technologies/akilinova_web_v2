"use client";

import { useState } from "react";
import {
  formatBytes,
  useFileUpload,
  type FileMetadata,
  type FileWithPreview,
} from "@/hooks/use-file-upload";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CircleAlertIcon,
  CloudUploadIcon,
  FileArchiveIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  HeadphonesIcon,
  ImageIcon,
  Loader2Icon,
  Trash2Icon,
  UploadIcon,
  VideoIcon,
} from "lucide-react";

interface MediaFileUploadProps {
  maxFiles?: number;
  maxSize?: number;
  accept?: string;
  multiple?: boolean;
  className?: string;
  folder?: string;
  uploading?: boolean;
  onUpload?: (file: File, folder?: string) => Promise<void>;
  onFilesChange?: (files: FileWithPreview[]) => void;
}

export function MediaFileUpload({
  maxFiles = 10,
  maxSize = 10 * 1024 * 1024,
  accept = "*",
  multiple = true,
  className,
  folder = "documents",
  uploading = false,
  onUpload,
  onFilesChange,
}: MediaFileUploadProps) {
  // Track operational statuses by their file item keys
  const [fileStatuses, setFileStatuses] = useState<
    Record<string, { status: "pending" | "uploading" | "completed" | "error"; error?: string }>
  >({});

  const [
    { files, isDragging, errors },
    {
      removeFile,
      clearFiles,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      getInputProps,
    },
  ] = useFileUpload({
    maxFiles,
    maxSize,
    accept,
    multiple,
    onFilesChange: (newFiles) => {
      setFileStatuses((prev) => {
        const updated = { ...prev };
        newFiles.forEach((f) => {
          if (!updated[f.id]) updated[f.id] = { status: "pending" };
        });
        return updated;
      });
      onFilesChange?.(newFiles);
    },
  });

  const handleClearAll = () => {
    setFileStatuses({});
    clearFiles();
  };

  const handleUploadAll = async () => {
    if (!onUpload) return;

    for (const fileItem of files) {
      const currentStatus = fileStatuses[fileItem.id]?.status;
      if (currentStatus === "completed" || currentStatus === "uploading") continue;
      if (!(fileItem.file instanceof File)) continue;

      try {
        setFileStatuses((prev) => ({
          ...prev,
          [fileItem.id]: { status: "uploading" },
        }));

        await onUpload(fileItem.file, folder);

        setFileStatuses((prev) => ({
          ...prev,
          [fileItem.id]: { status: "completed" },
        }));
        
        // Remove from the temporary staging grid view frame list after completion
        setTimeout(() => removeFile(fileItem.id), 1200);

      } catch (error) {
        setFileStatuses((prev) => ({
          ...prev,
          [fileItem.id]: {
            status: "error",
            error: error instanceof Error ? error.message : "Upload failed",
          },
        }));
      }
    }
  };

  const getFileIcon = (file: File | FileMetadata) => {
    const type = file.type;
    if (type.startsWith("image/")) return <ImageIcon className="size-4" />;
    if (type.startsWith("video/")) return <VideoIcon className="size-4" />;
    if (type.startsWith("audio/")) return <HeadphonesIcon className="size-4" />;
    if (type.includes("pdf")) return <FileTextIcon className="size-4" />;
    if (type.includes("word") || type.includes("doc")) return <FileTextIcon className="size-4" />;
    if (type.includes("excel") || type.includes("sheet")) return <FileSpreadsheetIcon className="size-4" />;
    if (type.includes("zip") || type.includes("rar")) return <FileArchiveIcon className="size-4" />;
    return <FileTextIcon className="size-4" />;
  };

  const getFileTypeLabel = (file: File | FileMetadata) => {
    const type = file.type;
    if (type.startsWith("image/")) return "Image";
    if (type.startsWith("video/")) return "Video";
    if (type.startsWith("audio/")) return "Audio";
    if (type.includes("pdf")) return "PDF";
    if (type.includes("word") || type.includes("doc")) return "Word";
    if (type.includes("excel") || type.includes("sheet")) return "Excel";
    if (type.includes("zip") || type.includes("rar")) return "Archive";
    if (type.includes("json")) return "JSON";
    if (type.includes("text")) return "Text";
    return "File";
  };

  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* Upload Drag and Drop Area */}
      <div
        className={cn(
          "relative rounded-lg border border-dashed p-6 text-center transition-colors",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:border-muted-foreground/50",
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input {...getInputProps()} className="sr-only" />

        <div className="flex flex-col items-center gap-4">
          <div
            className={cn(
              "flex h-16 w-16 items-center justify-center rounded-full bg-muted transition-colors",
              isDragging && "bg-primary/10",
            )}
          >
            <UploadIcon className="h-5 w-5 text-muted-foreground" />
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Upload files to storage</h3>
            <p className="text-muted-foreground text-sm">
              Drag and drop files here or click to browse
            </p>
            <p className="text-xs text-muted-foreground">
              Maximum file size: {formatBytes(maxSize)} • Maximum files: {maxFiles}
            </p>
          </div>

          <Button onClick={openFileDialog}>
            <UploadIcon className="h-4 w-4" />
            Select files
          </Button>
        </div>
      </div>

      {/* Unified File Queue Monitoring View Table Section */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-medium">
              Files ({files.length})
            </h3>

            <div className="flex gap-2">
              <Button onClick={openFileDialog} variant="outline" size="sm">
                <CloudUploadIcon className="h-4 w-4" />
                Add files
              </Button>

              <Button
                onClick={handleClearAll}
                variant="outline"
                size="sm"
                disabled={uploading}
              >
                <Trash2Icon className="h-4 w-4" />
                Remove all
              </Button>

              <Button
                onClick={handleUploadAll}
                size="sm"
                disabled={uploading || !onUpload}
              >
                {uploading ? (
                  <Loader2Icon className="h-4 w-4 animate-spin" />
                ) : (
                  <UploadIcon className="h-4 w-4" />
                )}
                Upload
              </Button>
            </div>
          </div>

          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="text-xs">
                  <TableHead className="h-9 ps-4">Name</TableHead>
                  <TableHead className="h-9">Type</TableHead>
                  <TableHead className="h-9">Size</TableHead>
                  <TableHead className="h-9">Status</TableHead>
                  <TableHead className="h-9 w-[80px]">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {files.map((fileItem) => {
                  const currentStatus = fileStatuses[fileItem.id] || { status: "pending" };
                  return (
                    <TableRow key={fileItem.id}>
                      <TableCell className="py-2 ps-4">
                        <div className="flex items-center gap-2">
                          <div className="flex size-8 shrink-0 items-center justify-center text-muted-foreground">
                            {currentStatus.status === "uploading" ? (
                              <Loader2Icon className="size-4 animate-spin" />
                            ) : (
                              getFileIcon(fileItem.file)
                            )}
                          </div>
                          <p className="max-w-[120px] truncate text-sm font-medium">
                            {fileItem.file.name}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="py-2">
                        <Badge variant="secondary" className="text-xs">
                          {getFileTypeLabel(fileItem.file)}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-2 text-sm text-muted-foreground">
                        {formatBytes(fileItem.file.size)}
                      </TableCell>
                      <TableCell className="py-2">
                        <Badge
                          variant={
                            currentStatus.status === "error"
                              ? "destructive"
                              : currentStatus.status === "completed"
                                ? "default"
                                : "secondary"
                          }
                          className="text-xs capitalize"
                        >
                          {currentStatus.status}
                        </Badge>
                        {currentStatus.error && (
                          <p className="text-[10px] text-destructive mt-0.5 max-w-[150px] truncate">
                            {currentStatus.error}
                          </p>
                        )}
                      </TableCell>
                      <TableCell className="py-2">
                        <Button
                          onClick={() => removeFile(fileItem.id)}
                          variant="ghost"
                          size="icon"
                          className="size-8"
                          disabled={currentStatus.status === "uploading"}
                        >
                          <Trash2Icon className="size-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>
      )}

      {/* Errors Output Segment Block */}
      {errors.length > 0 && (
        <Alert variant="destructive" className="mt-5">
          <CircleAlertIcon />
          <AlertTitle>File upload error(s)</AlertTitle>
          <AlertDescription>
            {errors.map((error, index) => (
              <p key={index} className="last:mb-0">
                {error}
              </p>
            ))}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}