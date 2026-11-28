const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_MEDIA_DATA_URL_LENGTH = 850_000;

export async function compressImageFile(
  file: File,
  maxDimension = 1280,
  quality = 0.82
): Promise<{dataUrl: string; mimeType: 'image/webp' | 'image/jpeg'}> {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Please upload a PNG, JPG, or WEBP image.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Image file must be under 10 MB.');
  }

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Unable to decode selected image.'));
      el.src = bitmapUrl;
    });

    const scale = Math.min(1, maxDimension / Math.max(img.width, img.height, 1));
    const targetWidth = Math.max(1, Math.round(img.width * scale));
    const targetHeight = Math.max(1, Math.round(img.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Unable to initialize image compression.');
    }
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

    let mimeType: 'image/webp' | 'image/jpeg' = 'image/webp';
    let dataUrl = canvas.toDataURL('image/webp', quality);

    if (!dataUrl.startsWith('data:image/webp')) {
      mimeType = 'image/jpeg';
      dataUrl = canvas.toDataURL('image/jpeg', quality);
    }

    if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
      dataUrl = canvas.toDataURL(mimeType, 0.65);
    }

    if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
      throw new Error('Compressed image is still too large. Please pick a smaller image.');
    }

    return {dataUrl, mimeType};
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}

export async function readDocumentFileForCloud(
  file: File
): Promise<{dataUrl: string; mimeType: 'image/png' | 'image/jpeg' | 'image/webp' | 'application/pdf'}> {
  if (ALLOWED_IMAGE_TYPES.has(file.type)) {
    return compressImageFile(file);
  }
  if (file.type !== 'application/pdf') {
    throw new Error('Unsupported format. Please upload PNG, JPG, WEBP, or PDF.');
  }
  if (file.size > 620 * 1024) {
    throw new Error('PDF file must be under 620 KB for persistent cloud storage.');
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Unable to read PDF file.'));
      }
    };
    reader.onerror = () => reject(new Error('Unable to read PDF file.'));
    reader.readAsDataURL(file);
  });

  if (dataUrl.length > MAX_MEDIA_DATA_URL_LENGTH) {
    throw new Error('PDF exceeds cloud storage limit (620 KB). Please upload a lighter PDF.');
  }

  return {dataUrl, mimeType: 'application/pdf'};
}
