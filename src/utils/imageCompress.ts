export const PROFILE_PHOTO_SIZE = 160;
export const PROFILE_PHOTO_QUALITY = 0.78;
export const PROFILE_PHOTO_MAX_BYTES = 40 * 1024;
export const PROFILE_PHOTO_MAX_CHARS = 70_000;
const PROFILE_PHOTO_INPUT_MAX_BYTES = 15 * 1024 * 1024;

const PROFILE_PHOTO_DATA_URL_REGEX =
  /^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/;

export interface SquareCropRect {
  sx: number;
  sy: number;
  side: number;
}

/**
 * Computes centered square crop coordinates for any image dimensions.
 */
export function computeCenterSquareCrop(
  width: number,
  height: number
): SquareCropRect {
  const safeW = Math.max(1, Math.floor(Number(width) || 1));
  const safeH = Math.max(1, Math.floor(Number(height) || 1));
  const side = Math.min(safeW, safeH);
  return {
    sx: Math.floor((safeW - side) / 2),
    sy: Math.floor((safeH - side) / 2),
    side,
  };
}

/**
 * Estimates the decoded byte size of a base64 data URL.
 */
export function estimateBase64DataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return dataUrl.length;
  const b64 = dataUrl.slice(commaIdx + 1).trim();
  if (!b64) return 0;
  let padding = 0;
  if (b64.endsWith('==')) padding = 2;
  else if (b64.endsWith('=')) padding = 1;
  return Math.max(0, Math.floor((b64.length * 3) / 4) - padding);
}

/**
 * Validates that a value is a safe, compressed JPEG/WebP base64 profile photo data URL.
 */
export function isValidProfilePhotoDataUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  if (value.length === 0 || value.length > PROFILE_PHOTO_MAX_CHARS) return false;
  return PROFILE_PHOTO_DATA_URL_REGEX.test(value);
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () =>
      reject(new Error('Could not decode the selected image. Try a JPG, PNG, or WebP file.'));
    img.src = src;
  });
}

function readBlobAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(blob);
  });
}

export interface CompressProfilePhotoOptions {
  size?: number;
  quality?: number;
  maxBytes?: number;
}

/**
 * Center-crops an image file/blob to a square 160x160 WebP (or JPEG fallback)
 * base64 data URL capped under ~40 KB for direct storage in Firestore `leaderboard/{uid}`.
 */
export async function compressProfilePhoto(
  file: File | Blob,
  options?: CompressProfilePhotoOptions
): Promise<string> {
  if (file.type && !file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPG, PNG, or WebP).');
  }
  if (file.size > PROFILE_PHOTO_INPUT_MAX_BYTES) {
    throw new Error('Image is too large. Please pick a photo under 15 MB.');
  }
  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    throw new Error('Image compression requires a browser environment.');
  }

  const targetSize = Math.max(32, Math.min(320, Math.round(options?.size ?? PROFILE_PHOTO_SIZE)));
  const initialQuality = options?.quality ?? PROFILE_PHOTO_QUALITY;
  const maxBytes = options?.maxBytes ?? PROFILE_PHOTO_MAX_BYTES;

  let objectUrl: string | null = null;
  let img: HTMLImageElement;
  try {
    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      objectUrl = URL.createObjectURL(file);
      img = await loadHtmlImage(objectUrl);
    } else {
      const fallbackUrl = await readBlobAsDataUrl(file);
      img = await loadHtmlImage(fallbackUrl);
    }
  } finally {
    if (objectUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(objectUrl);
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetSize;
  canvas.height = targetSize;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas is not available in this browser to compress your photo.');
  }

  // Fill with white so transparent PNG/WebP avatars never render black on JPEG fallback.
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetSize, targetSize);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const { sx, sy, side } = computeCenterSquareCrop(
    img.naturalWidth || img.width,
    img.naturalHeight || img.height
  );
  ctx.drawImage(img, sx, sy, side, side, 0, 0, targetSize, targetSize);

  const webpCandidate = canvas.toDataURL('image/webp', initialQuality);
  const mimeType: 'image/webp' | 'image/jpeg' = webpCandidate.startsWith('data:image/webp')
    ? 'image/webp'
    : 'image/jpeg';

  let dataUrl =
    mimeType === 'image/webp'
      ? webpCandidate
      : canvas.toDataURL('image/jpeg', initialQuality);

  const qualitySteps = [0.68, 0.58, 0.48, 0.38];
  for (const q of qualitySteps) {
    if (estimateBase64DataUrlBytes(dataUrl) <= maxBytes && dataUrl.length <= PROFILE_PHOTO_MAX_CHARS) {
      break;
    }
    dataUrl = canvas.toDataURL(mimeType, q);
  }

  if (!isValidProfilePhotoDataUrl(dataUrl)) {
    throw new Error('Compressed image exceeded size limits. Please try a simpler or smaller photo.');
  }

  return dataUrl;
}
