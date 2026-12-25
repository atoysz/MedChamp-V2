import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ExtractedSlide {
  pageNumber: number;
  text: string;
}

export interface ExtractedLecture {
  fileName: string;
  lectureTitle: string;
  pageCount: number;
  pages: ExtractedSlide[];
  fullText: string;
  isScanned: boolean;
  scannedPageNumbers: number[];
}

export function buildFullLectureText(pages: ExtractedSlide[]): string {
  return [...pages]
    .sort((a, b) => a.pageNumber - b.pageNumber)
    .map((p) => `[Slide ${p.pageNumber}]\n${p.text}`)
    .join('\n\n');
}

function cleanLectureTitleFromFile(fileName: string): string {
  return (
    fileName
      .replace(/\.(pdf|txt|md)$/i, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120) || 'Uploaded Lecture Notes'
  );
}

export async function extractLectureFile(file: File): Promise<ExtractedLecture> {
  const name = file.name || 'lecture_notes.pdf';
  const lectureTitle = cleanLectureTitleFromFile(name);
  const isText = /\.(txt|md)$/i.test(name) || file.type.startsWith('text/');

  if (isText) {
    const raw = (await file.text()).replace(/\r/g, '').trim();
    if (raw.length < 30) {
      throw new Error(
        'This text file has too little content (need at least 30 characters).'
      );
    }
    const chunks = raw
      .split(/\n(?=(?:slide|page|lec|lecture)\s*\d+)|\n{3,}/i)
      .map((c) => c.trim())
      .filter((c) => c.length > 0);
    const pages: ExtractedSlide[] = (chunks.length ? chunks : [raw]).map(
      (text, idx) => ({
        pageNumber: idx + 1,
        text,
      })
    );
    const fullText = buildFullLectureText(pages);
    return {
      fileName: name,
      lectureTitle,
      pageCount: pages.length,
      pages,
      fullText,
      isScanned: false,
      scannedPageNumbers: [],
    };
  }

  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const pages: ExtractedSlide[] = [];
  const scannedPageNumbers: number[] = [];

  for (let p = 1; p <= pdf.numPages; p += 1) {
    const page = await pdf.getPage(p);
    const textContent = await page.getTextContent();
    const lines: string[] = [];
    let currentLine: string[] = [];
    let lastY: number | null = null;

    for (const item of textContent.items) {
      if (!('str' in item)) continue;
      const str = item.str;
      const y = Array.isArray(item.transform) ? item.transform[5] : null;
      if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
        if (currentLine.length) {
          lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
          currentLine = [];
        }
      }
      if (str.trim()) currentLine.push(str.trim());
      if (y !== null) lastY = y;
      if ('hasEOL' in item && item.hasEOL && currentLine.length) {
        lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
        currentLine = [];
        lastY = null;
      }
    }
    if (currentLine.length) {
      lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
    }

    const pageText = lines.filter(Boolean).join('\n').trim();
    const nonWsLen = pageText.replace(/\s+/g, '').length;
    if (nonWsLen >= 20) {
      pages.push({ pageNumber: p, text: pageText });
    } else {
      if (pageText) {
        pages.push({ pageNumber: p, text: pageText });
      }
      scannedPageNumbers.push(p);
    }
  }

  const fullText = buildFullLectureText(pages);
  const totalNonWs = fullText.replace(/\s+/g, '').length;
  const isScanned =
    totalNonWs < 30 ||
    (pdf.numPages > 0 && scannedPageNumbers.length / pdf.numPages > 0.5);

  return {
    fileName: name,
    lectureTitle,
    pageCount: pdf.numPages,
    pages,
    fullText,
    isScanned,
    scannedPageNumbers,
  };
}

/**
 * Renders a PDF slide to a high-res compressed WebP (or JPEG fallback) data URL
 * for the Slide-to-OSPE Pin Builder.
 */
export async function renderPdfPageToDataUrl(
  file: File,
  pageNumber: number
): Promise<string> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const safePage = Math.max(1, Math.min(pdf.numPages, pageNumber));
  const page = await pdf.getPage(safePage);

  const baseVp = page.getViewport({ scale: 1 });
  const targetWidth = 960;
  const scale = Math.min(2, targetWidth / Math.max(1, baseVp.width));
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to initialize canvas for slide rendering.');
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvas, canvasContext: ctx, viewport }).promise;

  const webp = canvas.toDataURL('image/webp', 0.8);
  if (webp.startsWith('data:image/webp')) {
    return webp;
  }
  return canvas.toDataURL('image/jpeg', 0.78);
}

export async function renderPdfPagesForOcr(
  file: File,
  pageNumbers: number[]
): Promise<Array<{ pageNumber: number; imageDataUrl: string }>> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const output: Array<{ pageNumber: number; imageDataUrl: string }> = [];

  for (const num of pageNumbers) {
    const safePage = Math.max(1, Math.min(pdf.numPages, num));
    const page = await pdf.getPage(safePage);
    const baseVp = page.getViewport({ scale: 1 });
    const scale = Math.min(2, 1024 / Math.max(1, baseVp.width));
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvas, canvasContext: ctx, viewport }).promise;
    const imageDataUrl = canvas.toDataURL('image/jpeg', 0.75);
    output.push({ pageNumber: safePage, imageDataUrl });
  }

  return output;
}

export async function runOfflineOcrOnPages(
  file: File,
  pageNumbers: number[],
  onProgress?: (done: number, total: number, pageNum: number) => void
): Promise<ExtractedSlide[]> {
  if (!pageNumbers.length) return [];
  const { createWorker } = await import('tesseract.js');
  const rendered = await renderPdfPagesForOcr(file, pageNumbers);
  const worker = await createWorker('eng');
  const results: ExtractedSlide[] = [];

  try {
    for (let i = 0; i < rendered.length; i += 1) {
      const entry = rendered[i];
      onProgress?.(i, rendered.length, entry.pageNumber);
      const res = await worker.recognize(entry.imageDataUrl);
      const text = (res?.data?.text || '')
        .replace(/\r/g, '')
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .join('\n')
        .trim();
      if (text) {
        results.push({ pageNumber: entry.pageNumber, text });
      }
      onProgress?.(i + 1, rendered.length, entry.pageNumber);
    }
  } finally {
    await worker.terminate();
  }

  return results;
}
