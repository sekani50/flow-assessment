export async function uploadFile(file: File | Blob | string, type: string): Promise<string | null> {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('cloud_name', 'dkdrbjfdt')
  formData.append('upload_preset', 'smartbest')

  if (type === 'video') {
    formData.append('resource_type', 'video')
  } else if (type === 'pdf') {
    formData.append('resource_type', 'raw')
  } else if (type === 'audio') {
    formData.append('resource_type', 'audio')
  } else {
    formData.append('resource_type', 'image')
  }

  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/dkdrbjfdt/${type === 'pdf' ? 'raw' : type}/upload`,
      {
        method: 'POST',
        body: formData,
      }
    )

    if (response.ok) {
      const data = await response.json()
      return data.secure_url
    } else {
      console.error('Failed to upload image')
      return null
    }
  } catch (error) {
    console.error('Error uploading image:', error)
    return null
  }
}

