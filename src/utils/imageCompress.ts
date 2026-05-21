export const compressImageFile = async (file: File, maxSizeKB = 400): Promise<File> => {
  if (!file.type.startsWith('image/') || file.size / 1024 <= maxSizeKB) {
    return file
  }

  const imageBitmap = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  const maxDimension = 1200
  const ratio = Math.min(maxDimension / imageBitmap.width, maxDimension / imageBitmap.height, 1)
  canvas.width = Math.round(imageBitmap.width * ratio)
  canvas.height = Math.round(imageBitmap.height * ratio)
  const ctx = canvas.getContext('2d')
  if (!ctx) return file
  ctx.drawImage(imageBitmap, 0, 0, canvas.width, canvas.height)

  return new Promise((resolve) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          resolve(file)
          return
        }
        resolve(new File([blob], file.name, { type: file.type }))
      },
      file.type,
      0.65,
    )
  })
}
