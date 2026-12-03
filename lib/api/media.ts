export async function uploadMedia(file: File, folder = "general") {
  const formData = new FormData()

  formData.append("file", file)
  formData.append("folder", folder)

  const response = await fetch("/api/admin/media", {
    method: "POST",
    body: formData,
  })

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    console.error("MEDIA_UPLOAD_API_ERROR:", data)

    throw new Error(
      data?.error || data?.message || "Failed to upload media"
    )
  }

  return data
}

export async function getMediaAssets() {
  const response = await fetch("/api/admin/media")

  if (!response.ok) {
    throw new Error("Failed to fetch media assets")
  }

  return response.json()
}

export async function deleteMediaAsset(id: string) {
  const response = await fetch(`/api/admin/media/${id}`, {
    method: "DELETE",
  })

  if (!response.ok) {
    throw new Error("Failed to delete media asset")
  }

  return response.json()
}