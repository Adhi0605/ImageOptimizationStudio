import pica from "pica";
import type { OutputFormat, OutputResult } from "../types";

const picaInstance = pica();

/** Decode a File into an HTMLImageElement, resolved once it can be drawn. */
export function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Could not read this image file."));
    img.src = url;
  });
}

/**
 * Resize (via Pica, which uses a Lanczos-style filter for higher quality
 * downscaling than the browser's default canvas draw) and re-encode an
 * image at a given quality / format entirely in the browser.
 */
export async function processImage(
  source: HTMLImageElement,
  targetWidth: number,
  targetHeight: number,
  format: OutputFormat,
  quality: number
): Promise<OutputResult> {
  const start = performance.now();

  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = source.naturalWidth;
  srcCanvas.height = source.naturalHeight;
  const sctx = srcCanvas.getContext("2d");
  if (!sctx) throw new Error("Canvas 2D context is unavailable in this browser.");
  sctx.drawImage(source, 0, 0);

  const destCanvas = document.createElement("canvas");
  destCanvas.width = Math.max(1, Math.round(targetWidth));
  destCanvas.height = Math.max(1, Math.round(targetHeight));

  const sameSize =
    destCanvas.width === srcCanvas.width && destCanvas.height === srcCanvas.height;

  let outCanvas = destCanvas;
  if (sameSize) {
    const dctx = destCanvas.getContext("2d");
    dctx?.drawImage(srcCanvas, 0, 0);
  } else {
    outCanvas = await picaInstance.resize(srcCanvas, destCanvas, {
      quality: 3,
    });
  }

  // PNG ignores the quality argument (lossless), which is fine — the
  // slider still governs JPEG/WebP encoding quality.
  const blob: Blob = await new Promise((resolve, reject) => {
    outCanvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Encoding failed for this format."))),
      format,
      format === "image/png" ? undefined : quality
    );
  });

  const url = URL.createObjectURL(blob);
  const msElapsed = performance.now() - start;

  return {
    blob,
    url,
    width: outCanvas.width,
    height: outCanvas.height,
    size: blob.size,
    format,
    msElapsed,
  };
}

export function bytesToReadable(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unitIndex = 0;
  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex++;
  }
  return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unitIndex]}`;
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
