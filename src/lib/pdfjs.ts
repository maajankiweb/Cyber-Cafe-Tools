"use client";

let workerConfigured = false;

export async function getPdfJs() {
  const pdfjs = await import("pdfjs-dist");
  if (!workerConfigured && typeof window !== "undefined") {
    // NOTE: public/pdf.worker.min.mjs is a copy of
    // node_modules/pdfjs-dist/build/pdf.worker.min.mjs. It MUST be re-copied
    // whenever pdfjs-dist is upgraded, or pdf.js will fail with an
    // API/worker version mismatch.
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
    workerConfigured = true;
  }
  return pdfjs;
}

export async function renderPdfPageToCanvas(
  pdfDoc: any,
  pageNum: number,
  scale = 1.5
): Promise<HTMLCanvasElement> {
  const page = await pdfDoc.getPage(pageNum);
  // Cap the raster size so a huge page / high scale cannot allocate a
  // multi-hundred-megapixel canvas and crash the tab.
  const MAX_DIMENSION = 10000;
  const baseViewport = page.getViewport({ scale: 1 });
  const maxScale = Math.min(
    scale,
    MAX_DIMENSION / Math.max(baseViewport.width, baseViewport.height)
  );
  const viewport = page.getViewport({ scale: Math.max(maxScale, 0.1) });
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.floor(viewport.width));
  canvas.height = Math.max(1, Math.floor(viewport.height));
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");
  // Paint white first: pages with transparency would otherwise turn black
  // when the canvas is exported as JPEG.
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: ctx, viewport }).promise;
  return canvas;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/** True if the bytes look like a PDF (header may appear within the first KB). */
export function isPdfBytes(bytes: ArrayBuffer | Uint8Array): boolean {
  const head = new Uint8Array(
    bytes instanceof Uint8Array ? bytes.buffer : bytes,
    bytes instanceof Uint8Array ? bytes.byteOffset : 0,
    Math.min(1024, bytes.byteLength)
  );
  const text = String.fromCharCode(...head);
  return text.includes("%PDF-");
}

/**
 * Map low-level pdf.js / pdf-lib errors to messages a cyber-cafe operator
 * can act on. Never leak raw library messages like "No password given".
 */
export function friendlyPdfError(err: unknown, fallback: string): string {
  const e = err as { name?: string; code?: number; message?: string } | null;
  const name = e?.name || "";
  const message = e?.message || "";
  if (name === "PasswordException" || /password/i.test(message)) {
    return e?.code === 2 || /incorrect/i.test(message)
      ? "Incorrect password for this PDF. Check the password and try again."
      : "This PDF is password-protected. Unlock it first with the PDF Unlock tool (you need its password), then try again.";
  }
  if (name === "InvalidPDFException" || /invalid pdf|no pdf header|missing.*xref/i.test(message)) {
    return "This file is not a valid PDF, or it is badly corrupted. Try the PDF Repair tool, or re-download the original file.";
  }
  if (/is encrypted|input document.*encrypted/i.test(message)) {
    return "This PDF is password-protected / encrypted. Unlock it first with the PDF Unlock tool (you need its password), then try again.";
  }
  if (/winansi cannot encode/i.test(message)) {
    return "Only English / Latin characters are supported in this text field. Please remove Hindi or special symbols (like ₹) and try again.";
  }
  if (/failed to parse|unexpected end|invalid object|expected.*but got/i.test(message)) {
    return "Could not read this PDF — it may be corrupted. Try the PDF Repair tool, or use a fresh copy of the file.";
  }
  return fallback;
}

/**
 * Read the EXIF orientation (1-8) from JPEG bytes. Returns 1 when there is
 * no EXIF block. pdf-lib embeds JPEGs as-is, so phone photos with an EXIF
 * rotation would otherwise appear sideways in the output PDF.
 */
export function parseJpegExifOrientation(bytes: Uint8Array): number {
  try {
    if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return 1;
    let offset = 2;
    while (offset + 4 <= bytes.length) {
      if (bytes[offset] !== 0xff) return 1;
      const marker = bytes[offset + 1];
      const segmentLength = (bytes[offset + 2] << 8) | bytes[offset + 3];
      if (segmentLength < 2) return 1;
      if (marker === 0xe1) {
        // APP1 — check for "Exif\0\0"
        const start = offset + 4;
        if (
          bytes[start] === 0x45 && // E
          bytes[start + 1] === 0x78 && // x
          bytes[start + 2] === 0x69 && // i
          bytes[start + 3] === 0x66 // f
        ) {
          const tiff = start + 6;
          const littleEndian = bytes[tiff] === 0x49 && bytes[tiff + 1] === 0x49;
          const read16 = (o: number) =>
            littleEndian
              ? bytes[o] | (bytes[o + 1] << 8)
              : (bytes[o] << 8) | bytes[o + 1];
          const read32 = (o: number) =>
            littleEndian
              ? (bytes[o] |
                  (bytes[o + 1] << 8) |
                  (bytes[o + 2] << 16) |
                  (bytes[o + 3] << 24)) >>>
                0
              : ((bytes[o] << 24) |
                  (bytes[o + 1] << 16) |
                  (bytes[o + 2] << 8) |
                  bytes[o + 3]) >>>
                0;
          const ifdOffset = tiff + read32(tiff + 4);
          const entries = read16(ifdOffset);
          for (let i = 0; i < entries; i++) {
            const entry = ifdOffset + 2 + i * 12;
            if (read16(entry) === 0x0112) {
              const value = read16(entry + 8);
              return value >= 1 && value <= 8 ? value : 1;
            }
          }
          return 1;
        }
      }
      if (marker === 0xda) break; // start of scan — no more metadata
      offset += 2 + segmentLength;
    }
  } catch {
    return 1;
  }
  return 1;
}

export type PdfReadyImage = {
  bytes: ArrayBuffer;
  format: "png" | "jpg";
  width: number;
  height: number;
};

/**
 * Turn an uploaded image file into bytes pdf-lib can embed, based on the
 * actual file signature (not the browser-reported MIME type, which is often
 * empty). JPEGs with EXIF rotation and formats pdf-lib cannot embed
 * (WebP/GIF/BMP) are decoded and re-encoded via canvas; plain JPG/PNG pass
 * through untouched so quality and file size are preserved.
 */
export async function imageFileToPdfBytes(file: File): Promise<PdfReadyImage> {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const isPng =
    bytes.length > 8 &&
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47;
  const isJpeg = bytes.length > 2 && bytes[0] === 0xff && bytes[1] === 0xd8;

  if (isPng || (isJpeg && parseJpegExifOrientation(bytes) === 1)) {
    // Need pixel dimensions for page sizing; decode header only via bitmap.
    const bitmap = await createImageBitmap(file).catch(() => null);
    if (!bitmap) {
      throw new Error(`"${file.name}" could not be read as an image. It may be corrupted.`);
    }
    const { width, height } = bitmap;
    bitmap.close();
    return { bytes: buffer, format: isPng ? "png" : "jpg", width, height };
  }

  // EXIF-rotated JPEG, or WebP/GIF/BMP/etc: decode with orientation applied.
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error(
      `"${file.name}" is not a supported image. Please use JPG or PNG (HEIC photos must be converted to JPG first).`
    );
  }
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0);
  const { width, height } = bitmap;
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.92)
  );
  if (!blob) throw new Error(`"${file.name}" could not be converted.`);
  return { bytes: await blob.arrayBuffer(), format: "jpg", width, height };
}
