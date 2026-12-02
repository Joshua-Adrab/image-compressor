import { Button } from "@/components/ui/button";
import { cn, formatBytes } from "@/lib/utils";
import type { CompressedImage } from "@/types/image-compressor";
import { ArrowRight, Download, Eye, X } from "lucide-react";
import { memo } from "react";
import { PhotoView } from "react-photo-view";

interface ImagePreviewCardProps extends CompressedImage {
  onSingleFileDownload: (blob: Blob, fileName?: string) => void;
  onRemove: (id: string) => void;
}

const getFormatLabel = (fileType: string): string => {
  const subtype = fileType.split("/")[1]?.toUpperCase();
  if (subtype === "JPEG") {
    return "JPG";
  }
  return subtype || "IMG";
};

const ImagePreviewCard = memo(
  ({
    id,
    fileName,
    originalImageSize,
    compressedImageSize,
    fileType,
    compressionPercentage,
    previewUrl,
    blob,
    onSingleFileDownload,
    onRemove,
  }: ImagePreviewCardProps) => {
    const isSmaller = compressedImageSize < originalImageSize;
    const isSameSize = compressedImageSize === originalImageSize;
    const sizeRatio =
      originalImageSize > 0
        ? Math.min(
            100,
            Math.round((compressedImageSize / originalImageSize) * 100)
          )
        : 100;

    return (
      <article className="group bg-card border-border hover:border-brand/50 flex flex-col overflow-hidden rounded-2xl border shadow-xs transition-colors duration-200">
        <div className="checkerboard-bg border-border relative aspect-[16/10] w-full overflow-hidden border-b">
          <PhotoView src={previewUrl}>
            <div className="relative h-full w-full cursor-zoom-in">
              <img
                src={previewUrl}
                alt={fileName}
                loading="lazy"
                className="h-full w-full object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="bg-card/95 text-foreground border-border inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium shadow-sm backdrop-blur-sm">
                  <Eye className="size-3.5" aria-hidden="true" />
                  Preview
                </span>
              </div>
            </div>
          </PhotoView>

          <span className="bg-card/95 text-foreground border-border pointer-events-none absolute top-2.5 left-2.5 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-semibold shadow-2xs backdrop-blur-md">
            {getFormatLabel(fileType)}
          </span>

          <span
            className={cn(
              "pointer-events-none absolute top-2.5 right-2.5 rounded-full border px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums shadow-2xs backdrop-blur-md",
              isSmaller
                ? "bg-success border-success text-white"
                : isSameSize
                  ? "bg-card/95 border-border text-foreground"
                  : "bg-warning border-warning text-warning-foreground"
            )}
          >
            {isSameSize
              ? "Original"
              : isSmaller
                ? `${compressionPercentage}%`
                : `+${compressionPercentage}%`}
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 p-3.5">
          <p className="truncate text-sm font-medium" title={fileName}>
            {fileName}
          </p>

          <div className="space-y-1.5">
            <div className="text-muted-foreground flex items-center gap-1.5 font-mono text-xs tabular-nums">
              <span className={cn(isSmaller && "line-through opacity-70")}>
                {formatBytes(originalImageSize)}
              </span>
              <ArrowRight className="size-3 shrink-0" aria-hidden="true" />
              <span
                className={cn(
                  "font-semibold",
                  isSmaller ? "text-success" : "text-foreground"
                )}
              >
                {formatBytes(compressedImageSize)}
              </span>
            </div>

            <div
              className="bg-muted h-1.5 w-full overflow-hidden rounded-full"
              aria-hidden="true"
            >
              <div
                className={cn(
                  "h-full origin-left rounded-full transition-transform duration-300",
                  isSmaller ? "bg-success" : "bg-muted-foreground/40"
                )}
                style={{ transform: `scaleX(${sizeRatio / 100})` }}
              />
            </div>
          </div>

          <div className="mt-auto flex items-center gap-1.5 pt-1">
            <Button
              size="sm"
              variant="secondary"
              className="h-8 flex-1 text-xs"
              onClick={() => onSingleFileDownload(blob, fileName)}
            >
              <Download className="size-3.5" aria-hidden="true" />
              Download
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive size-8 shrink-0"
              aria-label={`Remove ${fileName}`}
              title="Remove image"
              onClick={() => onRemove(id)}
            >
              <X className="size-3.5" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </article>
    );
  }
);

ImagePreviewCard.displayName = "ImagePreviewCard";

export default ImagePreviewCard;
