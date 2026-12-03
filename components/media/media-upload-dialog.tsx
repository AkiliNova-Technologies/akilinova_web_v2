// components/media/media-upload-dialog.tsx
"use client"

import { useState } from "react"
import { FileTextIcon, ImageIcon, UploadIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

import { MediaFileUpload } from "@/components/media/media-file-upload"
import { MediaGalleryUpload } from "@/components/media/media-gallery-upload"

interface MediaUploadDialogProps {
  uploading?: boolean
  onUpload: (file: File, folder?: string) => Promise<void>
}

export function MediaUploadDialog({
  uploading = false,
  onUpload,
}: MediaUploadDialogProps) {
  const [open, setOpen] = useState(false)

  const handleUpload = async (file: File, folder?: string) => {
    await onUpload(file, folder)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <UploadIcon className="size-4" />
          Upload Media
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-5xl rounded-2xl">
        <DialogHeader>
          <DialogTitle>Upload media assets</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="images" className="w-full">
          <TabsList>
            <TabsTrigger value="images">
              <ImageIcon className="size-4" />
              Images
            </TabsTrigger>

            <TabsTrigger value="files">
              <FileTextIcon className="size-4" />
              Files
            </TabsTrigger>
          </TabsList>

          <TabsContent value="images" className="mt-4">
            <MediaGalleryUpload
              uploading={uploading}
              folder="gallery"
              onUpload={handleUpload}
            />
          </TabsContent>

          <TabsContent value="files" className="mt-4">
            <MediaFileUpload
              uploading={uploading}
              folder="documents"
              onUpload={handleUpload}
            />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}