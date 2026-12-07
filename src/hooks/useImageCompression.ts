import { filterValidFiles } from "@/lib/file-validation";
import {
  createZipFromImages,
  processImages,
  revokeCompressedImageUrls,
} from "@/lib/image-compression";
import type { CompressedImage, OutputFormat } from "@/types/image-compressor";
import { useCallback, useEffect, useRef, useState } from "react";

const DEFAULT_QUALITY = 60;
const DEFAULT_FORMAT: OutputFormat = "auto";
const QUALITY_DEBOUNCE_MS = 180;

interface UseImageCompressionOptions {
  initialQuality?: number;
  initialFormat?: OutputFormat;
  initialTargetSizeKB?: number | null;
}

interface FileEntry {
  id: string;
  file: File;
}

export const useImageCompression = ({
  initialQuality = DEFAULT_QUALITY,
  initialFormat = DEFAULT_FORMAT,
  initialTargetSizeKB = null,
}: UseImageCompressionOptions = {}) => {
  const [compressedImages, setCompressedImages] = useState<CompressedImage[]>(
    []
  );
  const [zipFile, setZipFile] = useState<Blob | null>(null);
  const [loading, setLoading] = useState(false);
  const [quality, setQuality] = useState(initialQuality);
  const [outputFormat, setOutputFormat] = useState<OutputFormat>(initialFormat);
  const [targetSizeKB, setTargetSizeKB] = useState<number | null>(
    initialTargetSizeKB
  );
  const [compressProgress, setCompressProgress] = useState(0);

  const activeImagesRef = useRef<CompressedImage[]>([]);
  const entriesRef = useRef<FileEntry[]>([]);
  const qualityRef = useRef(initialQuality);
  const formatRef = useRef<OutputFormat>(initialFormat);
  const targetSizeKBRef = useRef<number | null>(initialTargetSizeKB);
  const loadingRef = useRef(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const zipGenerationRef = useRef(0);

  const clearPendingDebounce = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  }, []);

  const compressFiles = useCallback(
    async (
      targetFiles: File[],
      targetQuality: number,
      targetFormat: OutputFormat,
      targetKB: number | null,
      mode: "replace" | "append"
    ) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      loadingRef.current = true;
      setLoading(true);
      setCompressProgress(0);

      const existingImages = mode === "append" ? activeImagesRef.current : [];
      const existingNames = existingImages.map((img) => img.fileName);

      try {
        const newImages = await processImages(
          targetFiles,
          targetQuality,
          targetFormat,
          setCompressProgress,
          controller.signal,
          existingNames,
          targetKB
        );

        if (controller.signal.aborted) {
          revokeCompressedImageUrls(newImages);
          return;
        }

        const nextImages =
          mode === "append" ? [...existingImages, ...newImages] : newImages;
        const nextEntries: FileEntry[] =
          mode === "append"
            ? [
                ...entriesRef.current,
                ...newImages.map((img, i) => ({
                  id: img.id,
                  file: targetFiles[i],
                })),
              ]
            : newImages.map((img, i) => ({
                id: img.id,
                file: targetFiles[i],
              }));

        const nextZip = await createZipFromImages(nextImages);

        if (controller.signal.aborted) {
          revokeCompressedImageUrls(newImages);
          return;
        }

        if (mode === "replace") {
          revokeCompressedImageUrls(activeImagesRef.current);
        }

        activeImagesRef.current = nextImages;
        entriesRef.current = nextEntries;
        zipGenerationRef.current += 1;

        setCompressedImages(nextImages);
        setZipFile(nextZip);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        console.error("Error processing images:", error);
        void import("sonner").then(({ toast }) => {
          toast.error("Failed to compress images. Please try again.");
        });
      } finally {
        if (abortControllerRef.current === controller) {
          loadingRef.current = false;
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    return () => {
      clearPendingDebounce();
      abortControllerRef.current?.abort();
      revokeCompressedImageUrls(activeImagesRef.current);
      activeImagesRef.current = [];
    };
  }, [clearPendingDebounce]);

  const handleImageUpload = useCallback(
    (incomingFiles: FileList | File[]) => {
      const validFiles = filterValidFiles(incomingFiles);
      if (validFiles.length === 0) {
        return;
      }

      clearPendingDebounce();

      if (!loadingRef.current && activeImagesRef.current.length > 0) {
        void compressFiles(
          validFiles,
          qualityRef.current,
          formatRef.current,
          targetSizeKBRef.current,
          "append"
        );
      } else {
        const combinedFiles = [
          ...entriesRef.current.map((entry) => entry.file),
          ...validFiles,
        ];
        void compressFiles(
          combinedFiles,
          qualityRef.current,
          formatRef.current,
          targetSizeKBRef.current,
          "replace"
        );
      }
    },
    [clearPendingDebounce, compressFiles]
  );

  // Global clipboard paste support (Ctrl+V / Cmd+V)
  useEffect(() => {
    const handlePaste = (event: ClipboardEvent) => {
      const items = event.clipboardData?.items;
      if (!items) {
        return;
      }

      const pastedImages: File[] = [];
      for (const item of Array.from(items)) {
        if (item.kind === "file" && item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            pastedImages.push(
              file.name
                ? file
                : new File(
                    [file],
                    `pasted-image.${file.type.split("/")[1] || "png"}`,
                    { type: file.type }
                  )
            );
          }
        }
      }

      if (pastedImages.length > 0) {
        event.preventDefault();
        handleImageUpload(pastedImages);
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [handleImageUpload]);

  const onQualityChange = useCallback(
    (nextQuality: number) => {
      const clamped = Math.min(100, Math.max(10, Math.round(nextQuality)));
      qualityRef.current = clamped;
      targetSizeKBRef.current = null;
      setQuality(clamped);
      setTargetSizeKB(null);

      clearPendingDebounce();

      if (entriesRef.current.length === 0) {
        return;
      }

      debounceTimerRef.current = setTimeout(() => {
        debounceTimerRef.current = null;
        void compressFiles(
          entriesRef.current.map((entry) => entry.file),
          clamped,
          formatRef.current,
          null,
          "replace"
        );
      }, QUALITY_DEBOUNCE_MS);
    },
    [clearPendingDebounce, compressFiles]
  );

  const onFormatChange = useCallback(
    (nextFormat: OutputFormat) => {
      if (nextFormat === formatRef.current) {
        return;
      }

      formatRef.current = nextFormat;
      setOutputFormat(nextFormat);
      clearPendingDebounce();

      if (entriesRef.current.length === 0) {
        return;
      }

      void compressFiles(
        entriesRef.current.map((entry) => entry.file),
        qualityRef.current,
        nextFormat,
        targetSizeKBRef.current,
        "replace"
      );
    },
    [clearPendingDebounce, compressFiles]
  );

  const onTargetSizeKBChange = useCallback(
    (nextKB: number | null) => {
      const normalized =
        nextKB === null ? null : Math.min(10240, Math.max(5, Math.round(nextKB)));
      if (normalized === targetSizeKBRef.current) {
        return;
      }

      targetSizeKBRef.current = normalized;
      setTargetSizeKB(normalized);
      clearPendingDebounce();

      if (entriesRef.current.length === 0) {
        return;
      }

      debounceTimerRef.current = setTimeout(() => {
        debounceTimerRef.current = null;
        void compressFiles(
          entriesRef.current.map((entry) => entry.file),
          qualityRef.current,
          formatRef.current,
          normalized,
          "replace"
        );
      }, QUALITY_DEBOUNCE_MS);
    },
    [clearPendingDebounce, compressFiles]
  );

  const removeImage = useCallback((id: string) => {
    const target = activeImagesRef.current.find((img) => img.id === id);
    if (!target) {
      return;
    }

    URL.revokeObjectURL(target.previewUrl);
    const remainingImages = activeImagesRef.current.filter(
      (img) => img.id !== id
    );
    const remainingEntries = entriesRef.current.filter(
      (entry) => entry.id !== id
    );

    activeImagesRef.current = remainingImages;
    entriesRef.current = remainingEntries;
    setCompressedImages(remainingImages);

    const generation = ++zipGenerationRef.current;

    if (remainingImages.length === 0) {
      setZipFile(null);
      setCompressProgress(0);
      return;
    }

    void createZipFromImages(remainingImages)
      .then((nextZip) => {
        if (zipGenerationRef.current === generation) {
          setZipFile(nextZip);
        }
      })
      .catch((error) => {
        console.error("Error rebuilding ZIP:", error);
      });
  }, []);

  const resetCompression = useCallback(() => {
    clearPendingDebounce();
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    loadingRef.current = false;

    revokeCompressedImageUrls(activeImagesRef.current);
    activeImagesRef.current = [];
    entriesRef.current = [];
    qualityRef.current = initialQuality;
    formatRef.current = initialFormat;
    targetSizeKBRef.current = initialTargetSizeKB;
    zipGenerationRef.current += 1;

    setQuality(initialQuality);
    setOutputFormat(initialFormat);
    setTargetSizeKB(initialTargetSizeKB);
    setCompressProgress(0);
    setLoading(false);
    setZipFile(null);
    setCompressedImages([]);
  }, [clearPendingDebounce, initialFormat, initialQuality, initialTargetSizeKB]);

  return {
    compressedImages,
    zipFile,
    loading,
    quality,
    outputFormat,
    targetSizeKB,
    compressProgress,
    handleImageUpload,
    onQualityChange,
    onFormatChange,
    onTargetSizeKBChange,
    removeImage,
    resetCompression,
  };
};
