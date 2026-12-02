import type { CompressedImage, OutputFormat } from "@/types/image-compressor";

const MIME_EXT_MAP: Record<string, string> = {
  "image/webp": ".webp",
  "image/jpeg": ".jpg",
  "image/png": ".png",
};

let fallbackIdCounter = 0;

const createImageId = (): string => {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return crypto.randomUUID();
  }
  fallbackIdCounter += 1;
  return `img-${Date.now()}-${fallbackIdCounter}`;
};

const normalizeMime = (mime: string): string =>
  mime === "image/jpg" ? "image/jpeg" : mime.toLowerCase();

const resolveTargetMime = (file: File, outputFormat: OutputFormat): string => {
  if (outputFormat === "webp") {
    return "image/webp";
  }
  if (outputFormat === "jpeg") {
    return "image/jpeg";
  }
  return file.type === "image/png" ? "image/webp" : "auto";
};

export const compressImage = async (
  file: File,
  quality: number,
  outputFormat: OutputFormat = "auto"
): Promise<Blob> => {
  const { default: Compressor } = await import("compressorjs");

  return new Promise((resolve, reject) => {
    new Compressor(file, {
      quality: quality / 100,
      mimeType: resolveTargetMime(file, outputFormat),
      convertSize: Infinity,
      convertTypes: [],
      success(result) {
        resolve(result);
      },
      error(err) {
        reject(err);
      },
    });
  });
};

export const revokeCompressedImageUrls = (images: CompressedImage[]) => {
  for (const image of images) {
    URL.revokeObjectURL(image.previewUrl);
  }
};

export const createZipFromImages = async (
  images: CompressedImage[]
): Promise<Blob> => {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  const imgFolder = zip.folder("compressed_images");

  for (const image of images) {
    imgFolder?.file(image.fileName, image.blob);
  }

  return zip.generateAsync({ type: "blob" });
};

const getUniqueFileName = (
  baseName: string,
  extension: string,
  usedNames: Set<string>
): string => {
  let candidate = `${baseName}-compressed${extension}`;
  let suffix = 2;

  while (usedNames.has(candidate.toLowerCase())) {
    candidate = `${baseName}-compressed-${suffix}${extension}`;
    suffix++;
  }

  usedNames.add(candidate.toLowerCase());
  return candidate;
};

export const processImages = async (
  files: File[],
  quality: number,
  outputFormat: OutputFormat,
  onProgress: (progress: number) => void,
  signal?: AbortSignal,
  existingNames: Iterable<string> = []
): Promise<CompressedImage[]> => {
  const compressedImages: CompressedImage[] = [];
  const usedNames = new Set(
    Array.from(existingNames, (name) => name.toLowerCase())
  );

  try {
    for (let i = 0; i < files.length; i++) {
      if (signal?.aborted) {
        throw new DOMException("Compression aborted", "AbortError");
      }

      const file = files[i];
      const compressedBlob = await compressImage(file, quality, outputFormat);

      if (signal?.aborted) {
        throw new DOMException("Compression aborted", "AbortError");
      }

      const inputMime = normalizeMime(file.type);
      const isKeepingSameFormat =
        outputFormat === "auto" ||
        (outputFormat === "webp" && inputMime === "image/webp") ||
        (outputFormat === "jpeg" && inputMime === "image/jpeg");

      // Fall back to the original file when keeping the same format didn't reduce size.
      const useOriginal =
        isKeepingSameFormat && compressedBlob.size >= file.size;
      const finalBlob: Blob = useOriginal ? file : compressedBlob;
      const finalType = normalizeMime(finalBlob.type || file.type);

      const dotIndex = file.name.lastIndexOf(".");
      const baseName =
        dotIndex !== -1 ? file.name.slice(0, dotIndex) : file.name;
      const originalExt = dotIndex !== -1 ? file.name.slice(dotIndex) : "";
      const formatChanged = !useOriginal && finalType !== inputMime;
      const outputExt = formatChanged
        ? (MIME_EXT_MAP[finalType] ?? originalExt)
        : originalExt;
      const outputFileName = getUniqueFileName(baseName, outputExt, usedNames);

      const rate =
        file.size > 0 ? ((finalBlob.size - file.size) / file.size) * 100 : 0;

      compressedImages.push({
        id: createImageId(),
        fileName: outputFileName,
        originalImageSize: file.size,
        compressedImageSize: finalBlob.size,
        fileType: finalType,
        previewUrl: URL.createObjectURL(finalBlob),
        blob: finalBlob,
        compressionPercentage: rate.toFixed(1),
      });

      const progress = Math.floor(((i + 1) / files.length) * 100);
      onProgress(progress);
    }

    if (signal?.aborted) {
      throw new DOMException("Compression aborted", "AbortError");
    }

    return compressedImages;
  } catch (error) {
    revokeCompressedImageUrls(compressedImages);
    throw error;
  }
};
