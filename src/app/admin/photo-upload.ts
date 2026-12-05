export const acceptedPhotoTypes = "image/jpeg,image/png,image/webp";

export function isPhotoType(file: File) {
  return !file.type || acceptedPhotoTypes.split(",").includes(file.type);
}

export function encodePhoto(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Foto tidak bisa disiapkan"));
    }, "image/webp", quality);
  });
}

export async function resizePhoto(image: HTMLImageElement) {
  const scale = Math.min(1, 1920 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Foto tidak bisa disiapkan");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  const photo = await encodePhoto(canvas, .86);
  if (photo.size <= 2_000_000) return photo;

  // Keep processing inside the request size limit even if the browser encodes as PNG.
  canvas.width = Math.max(1, Math.floor(canvas.width / 3));
  canvas.height = Math.max(1, Math.floor(canvas.height / 3));
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return encodePhoto(canvas, .82);
}

export async function compressPhoto(file: File) {
  const source = URL.createObjectURL(file);
  try {
    const image = new window.Image();
    image.src = source;
    await image.decode();
    return await resizePhoto(image);
  } finally {
    URL.revokeObjectURL(source);
  }
}
