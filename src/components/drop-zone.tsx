import { useDragAndDrop } from "@/hooks/useDragAndDrop";
import { ALLOWED_FORMATS } from "@/lib/file-validation";
import { cn } from "@/lib/utils";
import { ImagePlus, Upload } from "lucide-react";

interface DropZoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
  hasCompressedImages: boolean;
}

const ACCEPT_TYPES = ALLOWED_FORMATS.join(",");
const FORMAT_LABELS = ["JPG", "JPEG", "PNG", "WEBP"] as const;

const DropZone = ({ onFilesSelected, hasCompressedImages }: DropZoneProps) => {
  const {
    isDragActive,
    handleDragOver,
    handleDragEnter,
    handleDragLeave,
    handleDrop,
  } = useDragAndDrop(onFilesSelected);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(Array.from(e.target.files));
    }
    // Allow re-selecting the same file after resetting.
    e.target.value = "";
  };

  return (
    <label
      className={cn(
        "group focus-within:ring-ring/50 relative flex cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed shadow-xs transition-colors duration-200 focus-within:ring-3",
        isDragActive
          ? "border-brand bg-brand/8 ring-brand/20 scale-[1.005] ring-4"
          : "border-border bg-card hover:border-brand/70 hover:bg-card",
        hasCompressedImages
          ? "flex-row items-center justify-between gap-4 px-4 py-3.5 sm:px-5"
          : "flex-col items-center justify-center px-6 py-10 text-center sm:py-12"
      )}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      htmlFor="file-input"
    >
      <input
        multiple
        type="file"
        accept={ACCEPT_TYPES}
        onChange={handleFileChange}
        id="file-input"
        className="sr-only"
      />

      {hasCompressedImages ? (
        <>
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-xl border transition-colors",
                isDragActive
                  ? "border-brand/50 bg-brand/15 text-brand"
                  : "border-border bg-muted text-foreground/80 group-hover:text-brand group-hover:border-brand/40"
              )}
            >
              <ImagePlus className="size-4" aria-hidden="true" />
            </span>
            <div className="text-left">
              <p className="text-sm font-medium">
                {isDragActive
                  ? "Release to add images"
                  : "Add more images — drop, browse, or paste"}
              </p>
              <p className="text-muted-foreground text-xs">
                Supports JPG, PNG, and WEBP · Press{" "}
                <kbd className="bg-muted text-foreground border-border rounded border px-1 py-0.5 font-mono text-[10px] font-medium">
                  Ctrl+V
                </kbd>{" "}
                to paste
              </p>
            </div>
          </div>
          <span className="bg-secondary text-secondary-foreground border-border group-hover:bg-brand group-hover:text-brand-foreground group-hover:border-brand hidden shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:inline-flex">
            Browse Files
          </span>
        </>
      ) : (
        <>
          <div
            className={cn(
              "mb-4 flex size-14 shrink-0 items-center justify-center rounded-2xl border shadow-xs transition-transform duration-200",
              isDragActive
                ? "border-brand/50 bg-brand/15 text-brand scale-105"
                : "border-border bg-muted/70 text-foreground/80 group-hover:border-brand/50 group-hover:bg-brand/10 group-hover:text-brand group-hover:-translate-y-0.5"
            )}
          >
            <Upload className="size-6" aria-hidden="true" />
          </div>

          <p className="text-base font-semibold tracking-tight sm:text-lg">
            {isDragActive
              ? "Drop your images to compress"
              : "Drop images here, or click to browse"}
          </p>

          <p className="text-muted-foreground mt-1 text-xs sm:text-sm">
            Batch upload multiple files or paste directly with{" "}
            <kbd className="bg-muted text-foreground border-border rounded border px-1.5 py-0.5 font-mono text-[11px] font-medium">
              Ctrl+V
            </kbd>
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
            {FORMAT_LABELS.map((format) => (
              <span
                key={format}
                className="bg-muted text-foreground/80 border-border rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium"
              >
                {format}
              </span>
            ))}
          </div>
        </>
      )}
    </label>
  );
};

export default DropZone;
