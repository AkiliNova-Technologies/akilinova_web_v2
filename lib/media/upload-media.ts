import { supabaseAdmin } from "@/lib/supabase/admin"

type UploadMediaInput = {
  file: File
  folder?: string
}

function sanitizePathPart(value: string) {
  return value
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase()
}

export async function uploadMediaToSupabase({
  file,
  folder = "general",
}: UploadMediaInput) {
  const bucket = process.env.SUPABASE_MEDIA_BUCKET || "media"

  const safeFolder = sanitizePathPart(folder) || "general"
  const originalName = file.name || "file"

  const parts = originalName.split(".")
  const ext =
    parts.length > 1
      ? sanitizePathPart(parts.pop() || "bin")
      : "bin"

  const baseName = sanitizePathPart(parts.join(".")) || "file"

  const fileName = `${crypto.randomUUID()}-${baseName}.${ext}`
  const path = `${safeFolder}/${fileName}`

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  const { data, error } = await supabaseAdmin.storage
    .from(bucket)
    .upload(path, buffer, {
      contentType: file.type || "application/octet-stream",
      upsert: false,
    })

  if (error) {
    console.error("SUPABASE_UPLOAD_ERROR:", {
      message: error.message,
      name: error.name,
      bucket,
      path,
      fileName,
      fileType: file.type,
      fileSize: file.size,
    })

    throw new Error(`Supabase upload failed: ${error.message}`)
  }

  const { data: publicUrlData } = supabaseAdmin.storage
    .from(bucket)
    .getPublicUrl(data.path)

  return {
    bucket,
    path: data.path,
    url: publicUrlData.publicUrl,
    fileName,
  }
}