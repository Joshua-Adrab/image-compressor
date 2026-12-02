import { Button } from "@/components/ui/button";
import { downloadZip } from "@/lib/download";
import { cn, formatBytes } from "@/lib/utils";
import type { CompressedImage } from "@/types/image-compressor";
import { ArrowRight, FileArchive, RotateCcw } from "lucide-react";

interface ActionButtonsProps {
  compressedImages: CompressedImage[];
  zipFile: Blob | null;
  onReset: () => void;
}

const ActionButtons = ({
  compressedImages,
  zipFile,
  onReset,
}: ActionButtonsProps) => {
  const totalOriginal = compressedImages.reduce(
    (sum, img) => sum + img.originalImageSize,
    0
  );
  const totalCompressed = compressedImages.reduce(
    (sum, img) => sum + img.compressedImageSize,
    0
  );
  const bytesSaved = totalOriginal - totalCompressed;
  const percentChange =
    totalOriginal > 0
      ? ((totalCompressed - totalOriginal) / totalOriginal) * 100
      : 0;

  return (
    <div className="animate-fadeInFast bg-card border-border flex flex-col gap-3 rounded-2xl border p-3.5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="bg-muted text-foreground border-border rounded-full border px-2.5 py-0.5 text-xs font-semibold">
          {compressedImages.length}{" "}
          {compressedImages.length === 1 ? "image" : "images"}
        </span>

        <div className="text-muted-foreground flex items-center gap-1.5 font-mono text-xs tabular-nums">
          <span>{formatBytes(totalOriginal)}</span>
          <ArrowRight className="size-3.5 shrink-0" aria-hidden="true" />
          <span className="text-foreground font-semibold">
            {formatBytes(totalCompressed)}
          </span>
        </div>

        <span
          className={cn(
            "rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums",
            bytesSaved > 0
              ? "bg-success/12 text-success border-success/30"
              : bytesSaved === 0
                ? "bg-muted text-foreground/80 border-border"
                : "bg-warning/15 text-warning border-warning/35"
          )}
        >
          {bytesSaved > 0
            ? `${percentChange.toFixed(1)}% · ${formatBytes(bytesSaved)} saved`
            : bytesSaved === 0
              ? "Already optimal"
              : `+${Math.abs(percentChange).toFixed(1)}%`}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Reset
        </Button>
        <Button
          size="sm"
          disabled={!zipFile}
          onClick={() => downloadZip(zipFile)}
          className="bg-brand text-brand-foreground hover:bg-brand/90"
        >
          <FileArchive className="size-3.5" aria-hidden="true" />
          Download ZIP
        </Button>
      </div>
    </div>
  );
};

export default ActionButtons;
