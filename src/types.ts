export type OutputFormat = "image/jpeg" | "image/png" | "image/webp";

export interface SourceImage {
  file: File;
  url: string;
  width: number;
  height: number;
  size: number;
}

export interface OutputResult {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  size: number;
  format: OutputFormat;
  msElapsed: number;
}

export interface ResizeSettings {
  width: number;
  height: number;
  lockAspect: boolean;
  enabled: boolean;
}

export const FORMAT_LABELS: Record<OutputFormat, string> = {
  "image/jpeg": "JPEG",
  "image/png": "PNG",
  "image/webp": "WebP",
};

export const FORMAT_EXTENSIONS: Record<OutputFormat, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
