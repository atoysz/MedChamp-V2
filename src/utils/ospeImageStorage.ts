import { useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { auth, db, isFirebaseConfigured, storage } from '../lib/firebase';
import type { StudyCard } from '../types/medchamp';

export const OSPE_MEDIA_PREFIX = 'ospe-media://';
export const MAX_STUDY_ITEM_PAYLOAD_CHARS = 23800;

const IDB_NAME = 'medchamp_ospe_media_v1';
const IDB_STORE = 'media';

interface StoredMediaRecord {
  mediaId: string;
  dataUrl: string;
  mimeType: 'image/webp' | 'image/jpeg';
  sizeBytes: number;
  width: number;
  height: number;
  createdAt: number;
}

const memoryMediaStore = new Map<string, StoredMediaRecord>();

export function isOspeMediaRef(url?: string): boolean {
  return Boolean(url && url.startsWith(OSPE_MEDIA_PREFIX));
}

export function isInlineDataUrl(url?: string): boolean {
  return Boolean(url && url.startsWith('data:image/'));
}

export function extractMediaId(url: string): string {
  return url.slice(OSPE_MEDIA_PREFIX.length).trim();
}

function estimateDataUrlBytes(dataUrl: string): number {
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return dataUrl.length;
  const b64 = dataUrl.slice(commaIdx + 1);
  return Math.floor((b64.length * 3) / 4);
}

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, b64] = dataUrl.split(',');
  const mimeMatch = header?.match(/data:([^;]+)/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/webp';
  const binary = atob(b64 || '');
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

function openMediaDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const database = req.result;
        if (!database.objectStoreNames.contains(IDB_STORE)) {
          database.createObjectStore(IDB_STORE, { keyPath: 'mediaId' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPutMedia(record: StoredMediaRecord): Promise<void> {
  memoryMediaStore.set(record.mediaId, record);
  const database = await openMediaDb();
  if (!database) return;
  await new Promise<void>((resolve) => {
    try {
      const tx = database.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

async function idbGetMedia(mediaId: string): Promise<StoredMediaRecord | null> {
  const cached = memoryMediaStore.get(mediaId);
  if (cached) return cached;
  const database = await openMediaDb();
  if (!database) return null;
  return new Promise((resolve) => {
    try {
      const tx = database.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(mediaId);
      req.onsuccess = () => {
        const found = (req.result as StoredMediaRecord | undefined) ?? null;
        if (found) memoryMediaStore.set(mediaId, found);
        resolve(found);
      };
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export interface CompressedOspeImage {
  blob: Blob;
  dataUrl: string;
  mimeType: 'image/webp' | 'image/jpeg';
  sizeBytes: number;
  width: number;
  height: number;
}

function readSourceAsDataUrl(source: File | Blob | string): Promise<string> {
  if (typeof source === 'string') return Promise.resolve(source);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(source);
  });
}

/**
 * Compresses an uploaded or PDF-rendered OSPE image to WebP (max 1400px, <=320 KB target).
 * In Node/test environments without DOM <canvas>, preserves/measures the data URL cleanly.
 */
export async function compressOspeImageToWebp(
  source: File | Blob | string,
  maxDimension = 1400
): Promise<CompressedOspeImage> {
  const rawDataUrl = await readSourceAsDataUrl(source);

  if (typeof document === 'undefined' || typeof Image === 'undefined') {
    const isWebp = rawDataUrl.startsWith('data:image/webp');
    const mimeType: 'image/webp' | 'image/jpeg' = isWebp
      ? 'image/webp'
      : 'image/jpeg';
    const sizeBytes = estimateDataUrlBytes(rawDataUrl);
    const blob =
      typeof Blob !== 'undefined'
        ? new Blob([rawDataUrl], { type: mimeType })
        : ({ size: sizeBytes, type: mimeType } as unknown as Blob);
    return {
      blob,
      dataUrl: rawDataUrl,
      mimeType,
      sizeBytes,
      width: 1024,
      height: 768,
    };
  }

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(
        1,
        maxDimension / Math.max(img.width || 1, img.height || 1)
      );
      const width = Math.max(1, Math.round((img.width || 800) * scale));
      const height = Math.max(1, Math.round((img.height || 600) * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        const sizeBytes = estimateDataUrlBytes(rawDataUrl);
        resolve({
          blob: dataUrlToBlob(rawDataUrl),
          dataUrl: rawDataUrl,
          mimeType: 'image/jpeg',
          sizeBytes,
          width,
          height,
        });
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      let webpUrl = canvas.toDataURL('image/webp', 0.82);
      const supportsWebp = webpUrl.startsWith('data:image/webp');
      let mimeType: 'image/webp' | 'image/jpeg' = supportsWebp
        ? 'image/webp'
        : 'image/jpeg';

      let dataUrl = supportsWebp
        ? webpUrl
        : canvas.toDataURL('image/jpeg', 0.82);

      // Step down quality if larger than 320 KB so Firestore ospeMedia fallback stays well under 500 KB
      if (estimateDataUrlBytes(dataUrl) > 320_000) {
        dataUrl = supportsWebp
          ? canvas.toDataURL('image/webp', 0.7)
          : canvas.toDataURL('image/jpeg', 0.7);
      }

      const sizeBytes = estimateDataUrlBytes(dataUrl);
      resolve({
        blob: dataUrlToBlob(dataUrl),
        dataUrl,
        mimeType,
        sizeBytes,
        width,
        height,
      });
    };
    img.onerror = () => reject(new Error('Failed to decode OSPE image.'));
    img.src = rawDataUrl;
  });
}

export interface StoredOspeImageResult {
  imageUrl: string;
  mediaId: string;
  sizeBytes: number;
  mimeType: 'image/webp' | 'image/jpeg';
  width: number;
  height: number;
}

/**
 * Compresses an OSPE image to WebP and stores it in:
 * 1) Local IndexedDB + memory cache (always immediate),
 * 2) Firebase Cloud Storage (when configured & signed in), or
 * 3) Dedicated Firestore `ospeMedia/{mediaId}` collection (fallback when Storage bucket is absent).
 * Returns an external HTTPS URL or `ospe-media://<mediaId>` pointer (< 60 bytes) so `studyItems`
 * never hits Firestore's 24 KB payload limit.
 */
export async function storeOspeImage(
  source: File | Blob | string,
  opts?: { isPublic?: boolean }
): Promise<StoredOspeImageResult> {
  const compressed = await compressOspeImageToWebp(source);
  const mediaId = `ospeimg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const record: StoredMediaRecord = {
    mediaId,
    dataUrl: compressed.dataUrl,
    mimeType: compressed.mimeType,
    sizeBytes: compressed.sizeBytes,
    width: compressed.width,
    height: compressed.height,
    createdAt: Date.now(),
  };

  await idbPutMedia(record);

  const user = auth?.currentUser;
  if (isFirebaseConfigured && user) {
    if (storage) {
      try {
        const ext = compressed.mimeType === 'image/webp' ? 'webp' : 'jpg';
        const storageRef = ref(storage, `ospe_media/${user.uid}/${mediaId}.${ext}`);
        await uploadBytes(storageRef, compressed.blob, {
          contentType: compressed.mimeType,
        });
        const downloadUrl = await getDownloadURL(storageRef);
        return {
          imageUrl: downloadUrl,
          mediaId,
          sizeBytes: compressed.sizeBytes,
          mimeType: compressed.mimeType,
          width: compressed.width,
          height: compressed.height,
        };
      } catch (err) {
        console.warn('Cloud Storage upload failed; falling back to ospeMedia doc:', err);
      }
    }

    if (db && compressed.dataUrl.length <= 595_000) {
      try {
        await setDoc(doc(db, 'ospeMedia', mediaId), {
          ownerId: user.uid,
          mimeType: compressed.mimeType,
          dataUrl: compressed.dataUrl,
          sizeBytes: Math.min(500_000, Math.max(1, compressed.sizeBytes)),
          width: Math.max(1, compressed.width),
          height: Math.max(1, compressed.height),
          isPublic: Boolean(opts?.isPublic),
          createdAt: record.createdAt,
        });
      } catch (err) {
        console.warn('Firestore ospeMedia fallback failed; kept in local IndexedDB:', err);
      }
    }
  }

  return {
    imageUrl: `${OSPE_MEDIA_PREFIX}${mediaId}`,
    mediaId,
    sizeBytes: compressed.sizeBytes,
    mimeType: compressed.mimeType,
    width: compressed.width,
    height: compressed.height,
  };
}

export async function resolveOspeImageUrl(
  imageUrl?: string
): Promise<string | undefined> {
  if (!imageUrl || !isOspeMediaRef(imageUrl)) return imageUrl;
  const mediaId = extractMediaId(imageUrl);
  if (!mediaId) return undefined;

  const local = await idbGetMedia(mediaId);
  if (local?.dataUrl) return local.dataUrl;

  if (db && auth?.currentUser) {
    try {
      const snap = await getDoc(doc(db, 'ospeMedia', mediaId));
      if (snap.exists()) {
        const data = snap.data() as Record<string, unknown>;
        const dataUrl = String(data.dataUrl || '');
        if (dataUrl) {
          await idbPutMedia({
            mediaId,
            dataUrl,
            mimeType:
              data.mimeType === 'image/jpeg' ? 'image/jpeg' : 'image/webp',
            sizeBytes: Number(data.sizeBytes) || estimateDataUrlBytes(dataUrl),
            width: Number(data.width) || 1024,
            height: Number(data.height) || 768,
            createdAt: Number(data.createdAt) || Date.now(),
          });
          return dataUrl;
        }
      }
    } catch {
      // Ignore remote fetch errors when offline
    }
  }

  return undefined;
}

export function useResolvedOspeImage(imageUrl?: string): string | undefined {
  const [resolved, setResolved] = useState<string | undefined>(() =>
    imageUrl && !isOspeMediaRef(imageUrl) ? imageUrl : undefined
  );

  useEffect(() => {
    let active = true;
    if (!imageUrl) {
      setResolved(undefined);
      return;
    }
    if (!isOspeMediaRef(imageUrl)) {
      setResolved(imageUrl);
      return;
    }
    void resolveOspeImageUrl(imageUrl).then((url) => {
      if (active) setResolved(url);
    });
    return () => {
      active = false;
    };
  }, [imageUrl]);

  return resolved;
}

/**
 * Offloads any large inline `data:image/...` URL on an OSPE card into dedicated storage
 * so Firestore `studyItems.payloadJson` remains well below the 24 KB limit.
 */
export async function offloadInlineOspeImageIfNeeded<T extends StudyCard>(
  card: T,
  isPublic = false
): Promise<T> {
  if (
    card.format === 'OSPE' &&
    isInlineDataUrl(card.imageUrl) &&
    (card.imageUrl?.length ?? 0) > 1800
  ) {
    const stored = await storeOspeImage(card.imageUrl!, { isPublic });
    return {
      ...card,
      imageUrl: stored.imageUrl,
    };
  }
  return card;
}
