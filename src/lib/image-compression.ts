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
  if (outputFormat === "png") {
    return "image/png";
  }
  return file.type === "image/png" ? "image/webp" : "auto";
};

interface EncodeOptions {
  quality: number;
  mimeType: string;
  maxWidth?: number;
  maxHeight?: number;
}

const encodeWithCompressor = async (
  file: File,
  { quality, mimeType, maxWidth, maxHeight }: EncodeOptions
): Promise<Blob> => {
  const { default: Compressor } = await import("compressorjs");

  return new Promise((resolve, reject) => {
    new Compressor(file, {
      quality,
      mimeType,
      maxWidth,
      maxHeight,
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

const readImageDimensions = (
  file: File
): Promise<{ width: number; height: number }> =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const width = img.naturalWidth || img.width;
      const height = img.naturalHeight || img.height;
      URL.revokeObjectURL(objectUrl);
      resolve({ width, height });
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });

export const compressImage = async (
  file: File,
  quality: number,
  outputFormat: OutputFormat = "auto"
): Promise<Blob> => {
  return encodeWithCompressor(file, {
    quality: quality / 100,
    mimeType: resolveTargetMime(file, outputFormat),
  });
};

export const compressImageToTargetKB = async (
  file: File,
  targetKB: number,
  outputFormat: OutputFormat = "auto",
  signal?: AbortSignal
): Promise<Blob> => {
  const targetBytes = Math.max(5, Math.round(targetKB)) * 1024;
  const inputMime = normalizeMime(file.type);
  const resolvedMime =
    outputFormat === "auto"
      ? inputMime === "image/png"
        ? "image/webp"
        : inputMime === "image/webp"
          ? "image/webp"
          : "image/jpeg"
      : resolveTargetMime(file, outputFormat);

  const checkAbort = () => {
    if (signal?.aborted) {
      throw new DOMException("Compression aborted", "AbortError");
    }
  };

  let bestUnder: Blob | null = null;
  let smallest: Blob | null = null;

  const track = (blob: Blob) => {
    if (!smallest || blob.size < smallest.size) {
      smallest = blob;
    }
    if (
      blob.size <= targetBytes &&
      (!bestUnder || blob.size > bestUnder.size)
    ) {
      bestUnder = blob;
    }
  };

  // Lossy formats (JPEG / WebP) can binary-search quality first at full dimensions.
  if (resolvedMime !== "image/png") {
    let low = 0.08;
    let high = 0.94;

    for (let step = 0; step < 6; step++) {
      checkAbort();
      const mid = Number(((low + high) / 2).toFixed(3));
      const candidate = await encodeWithCompressor(file, {
        quality: mid,
        mimeType: resolvedMime,
      });
      track(candidate);

      if (candidate.size <= targetBytes) {
        low = mid;
        if (candidate.size >= targetBytes * 0.9) {
          break;
        }
      } else {
        high = mid;
      }
    }

    if (bestUnder) {
      return bestUnder;
    }
  } else {
    checkAbort();
    const initialPng = await encodeWithCompressor(file, {
      quality: 0.9,
      mimeType: "image/png",
    });
    track(initialPng);
    if (bestUnder) {
      return bestUnder;
    }
  }

  // If full resolution still exceeds targetBytes, progressively scale dimensions down.
  checkAbort();
  const { width, height } = await readImageDimensions(file);
  let currentScale = 1;

  for (let pass = 0; pass < 5; pass++) {
    checkAbort();
    const refSize = smallest ? (smallest as Blob).size : file.size;
    const ratio = Math.sqrt(targetBytes / Math.max(refSize, 1)) * 0.92;
    const stepFactor = Math.min(0.84, Math.max(0.35, ratio));
    currentScale *= stepFactor;

    const maxWidth = Math.max(120, Math.round(width * currentScale));
    const maxHeight = Math.max(120, Math.round(height * currentScale));
    const encodeQuality = resolvedMime === "image/png" ? 0.9 : 0.72;

    const scaled = await encodeWithCompressor(file, {
      quality: encodeQuality,
      mimeType: resolvedMime,
      maxWidth,
      maxHeight,
    });
    track(scaled);

    if (scaled.size <= targetBytes) {
      return scaled;
    }

    if (resolvedMime !== "image/png") {
      checkAbort();
      const scaledLower = await encodeWithCompressor(file, {
        quality: 0.35,
        mimeType: resolvedMime,
        maxWidth,
        maxHeight,
      });
      track(scaledLower);
      if (scaledLower.size <= targetBytes) {
        return scaledLower;
      }
    }
  }

  return bestUnder ?? smallest ?? file;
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
  existingNames: Iterable<string> = [],
  targetSizeKB: number | null = null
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
      const compressedBlob =
        targetSizeKB && targetSizeKB > 0
          ? await compressImageToTargetKB(
              file,
              targetSizeKB,
              outputFormat,
              signal
            )
          : await compressImage(file, quality, outputFormat);

      if (signal?.aborted) {
        throw new DOMException("Compression aborted", "AbortError");
      }

      const inputMime = normalizeMime(file.type);
      const isKeepingSameFormat =
        outputFormat === "auto" ||
        (outputFormat === "webp" && inputMime === "image/webp") ||
        (outputFormat === "jpeg" && inputMime === "image/jpeg") ||
        (outputFormat === "png" && inputMime === "image/png");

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
