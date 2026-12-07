export type OutputFormat = "auto" | "webp" | "jpeg" | "png";

export interface CompressedImage {
  id: string;
  fileName: string;
  originalImageSize: number;
  compressedImageSize: number;
  fileType: string;
  previewUrl: string;
  blob: Blob;
  compressionPercentage: string;
}
