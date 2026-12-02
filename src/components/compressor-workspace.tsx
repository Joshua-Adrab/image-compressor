import DropZone from "@/components/drop-zone";
import ImageQualitySlider from "@/components/image-quality-slider";
import LoadingSpinner from "@/components/loading-spinner";
import { useImageCompression } from "@/hooks/useImageCompression";
import type { OutputFormat } from "@/types/image-compressor";
import { lazy, Suspense, useEffect, useRef } from "react";

const ActionButtons = lazy(() => import("@/components/action-buttons"));
const CompressedImagesGrid = lazy(
  () => import("@/components/compressed-images-grid")
);

interface CompressorWorkspaceProps {
  initialQuality?: number;
  initialFormat?: OutputFormat;
}

const CompressorWorkspace = ({
  initialQuality = 60,
  initialFormat = "auto",
}: CompressorWorkspaceProps) => {
  const {
    compressedImages,
    zipFile,
    loading,
    quality,
    outputFormat,
    compressProgress,
    handleImageUpload,
    onQualityChange,
    onFormatChange,
    removeImage,
    resetCompression,
  } = useImageCompression({ initialQuality, initialFormat });

  const resultsRef = useRef<HTMLDivElement>(null);
  const previousCountRef = useRef(0);

  useEffect(() => {
    const prevCount = previousCountRef.current;
    previousCountRef.current = compressedImages.length;

    if (prevCount === 0 && compressedImages.length > 0) {
      const timeoutId = setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
          inline: "nearest",
        });
      }, 250);

      return () => clearTimeout(timeoutId);
    }
  }, [compressedImages.length]);

  const hasCompressedImages = compressedImages.length > 0;

  return (
    <section
      id="compressor"
      aria-label="Image compression workspace"
      className="space-y-4"
    >
      <ImageQualitySlider
        value={quality}
        outputFormat={outputFormat}
        onQualityChange={onQualityChange}
        onFormatChange={onFormatChange}
      />

      <div className="space-y-4" ref={resultsRef}>
        <DropZone
          onFilesSelected={handleImageUpload}
          hasCompressedImages={hasCompressedImages}
        />

        {loading && (
          <div className="flex justify-center py-4">
            <LoadingSpinner compressProgress={compressProgress} />
          </div>
        )}

        {!loading && hasCompressedImages && (
          <Suspense fallback={null}>
            <ActionButtons
              compressedImages={compressedImages}
              zipFile={zipFile}
              onReset={resetCompression}
            />
            <CompressedImagesGrid
              compressedImages={compressedImages}
              onRemoveImage={removeImage}
            />
          </Suspense>
        )}
      </div>
    </section>
  );
};

export default CompressorWorkspace;
