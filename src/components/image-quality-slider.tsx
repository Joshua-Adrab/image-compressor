import { cn } from "@/lib/utils";
import type { OutputFormat } from "@/types/image-compressor";
import { SlidersHorizontal, Target } from "lucide-react";

interface ImageQualitySliderProps {
  value: number;
  outputFormat: OutputFormat;
  targetSizeKB: number | null;
  onQualityChange: (quality: number) => void;
  onFormatChange: (format: OutputFormat) => void;
  onTargetSizeKBChange: (targetKB: number | null) => void;
}

const QUALITY_PRESETS = [
  { label: "Compact", value: 40 },
  { label: "Balanced", value: 60 },
  { label: "High", value: 80 },
  { label: "Max", value: 95 },
] as const;

const TARGET_SIZE_PRESETS: { label: string; value: number | null }[] = [
  { label: "Off", value: null },
  { label: "20 KB", value: 20 },
  { label: "50 KB", value: 50 },
  { label: "100 KB", value: 100 },
  { label: "200 KB", value: 200 },
  { label: "500 KB", value: 500 },
  { label: "1 MB", value: 1024 },
];

const FORMAT_OPTIONS: {
  value: OutputFormat;
  label: string;
  hint: string;
}[] = [
  { value: "auto", label: "Auto", hint: "Keeps format · PNG → WebP" },
  { value: "webp", label: "WebP", hint: "Smallest size + transparency" },
  { value: "jpeg", label: "JPEG", hint: "Universal compatibility" },
  { value: "png", label: "PNG", hint: "Lossless + alpha transparency" },
];

const getQualityBadge = (quality: number) => {
  if (quality <= 25) {
    return {
      label: "Aggressive",
      className: "bg-destructive/12 text-destructive border-destructive/30",
    };
  }
  if (quality <= 50) {
    return {
      label: "Moderate",
      className: "bg-warning/15 text-warning border-warning/35",
    };
  }
  if (quality <= 85) {
    return {
      label: "Recommended",
      className: "bg-success/12 text-success border-success/30",
    };
  }
  return {
    label: "Minimal",
    className: "bg-muted text-foreground/80 border-border",
  };
};

const formatTargetLabel = (kb: number) =>
  kb >= 1024 && kb % 1024 === 0 ? `${kb / 1024} MB` : `${kb} KB`;

const ImageQualitySlider = ({
  value,
  outputFormat,
  targetSizeKB,
  onQualityChange,
  onFormatChange,
  onTargetSizeKBChange,
}: ImageQualitySliderProps) => {
  const badge = getQualityBadge(value);
  const progressPercent = ((value - 10) / 90) * 100;
  const activeFormatHint =
    FORMAT_OPTIONS.find((option) => option.value === outputFormat)?.hint ?? "";
  const hasTargetSize = targetSizeKB !== null && targetSizeKB > 0;

  return (
    <div className="bg-card border-border rounded-2xl border p-4 shadow-sm sm:p-5">
      <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-start">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="image-quality-slider"
              className="inline-flex items-center gap-2 text-sm font-semibold"
            >
              <SlidersHorizontal
                className="text-muted-foreground size-4"
                aria-hidden="true"
              />
              Compression Quality
            </label>
            <div className="flex items-center gap-2">
              {hasTargetSize ? (
                <span className="bg-success/12 text-success border-success/30 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold">
                  Auto-tuned ≤ {formatTargetLabel(targetSizeKB)}
                </span>
              ) : (
                <>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                      badge.className
                    )}
                  >
                    {badge.label}
                  </span>
                  <span className="bg-muted text-foreground border-border rounded-md border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums">
                    {value}%
                  </span>
                </>
              )}
            </div>
          </div>

          <input
            id="image-quality-slider"
            type="range"
            className={cn(
              "quality-slider w-full cursor-pointer",
              hasTargetSize && "opacity-55"
            )}
            style={
              {
                "--slider-progress": `${progressPercent}%`,
              } as React.CSSProperties
            }
            value={value}
            min={10}
            max={100}
            step={5}
            onChange={(event) => {
              const parsed = Number.parseInt(event.target.value, 10);
              if (!Number.isNaN(parsed)) {
                onQualityChange(parsed);
              }
            }}
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {QUALITY_PRESETS.map((preset) => {
                const isSelected = !hasTargetSize && value === preset.value;
                return (
                  <button
                    key={preset.value}
                    type="button"
                    onClick={() => onQualityChange(preset.value)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      isSelected
                        ? "border-brand bg-brand/12 text-brand font-semibold"
                        : "border-border bg-background text-foreground/85 hover:border-brand/50 hover:text-foreground"
                    )}
                  >
                    {preset.label}{" "}
                    <span className="font-mono text-[11px] opacity-85">
                      {preset.value}%
                    </span>
                  </button>
                );
              })}
            </div>
            <span className="text-muted-foreground hidden text-xs sm:inline">
              {hasTargetSize
                ? "Drag slider to switch back to manual %"
                : "Higher = larger file"}
            </span>
          </div>
        </div>

        <div className="border-border space-y-2.5 border-t pt-4 md:min-w-[252px] md:border-t-0 md:border-l md:pt-0 md:pl-5">
          <span className="block text-sm font-semibold">Output Format</span>
          <div
            role="radiogroup"
            aria-label="Output format"
            className="bg-muted border-border grid grid-cols-4 gap-1 rounded-xl border p-1"
          >
            {FORMAT_OPTIONS.map((option) => {
              const isSelected = outputFormat === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onFormatChange(option.value)}
                  className={cn(
                    "cursor-pointer rounded-lg px-2 py-2 text-xs font-medium transition-colors",
                    isSelected
                      ? "bg-card text-foreground ring-border/70 font-semibold shadow-xs ring-1"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <p className="text-muted-foreground text-xs">{activeFormatHint}</p>
        </div>
      </div>

      <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t pt-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-foreground/90 mr-1 inline-flex items-center gap-1.5 text-xs font-semibold">
            <Target className="text-brand size-3.5" aria-hidden="true" />
            Target Size:
          </span>
          {TARGET_SIZE_PRESETS.map((preset) => {
            const isSelected = targetSizeKB === preset.value;
            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onTargetSizeKBChange(preset.value)}
                className={cn(
                  "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                  isSelected
                    ? "border-brand bg-brand/12 text-brand font-semibold"
                    : "border-border bg-background text-muted-foreground hover:border-brand/50 hover:text-foreground"
                )}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <label className="inline-flex items-center gap-1.5 text-xs">
          <span className="text-muted-foreground">Custom:</span>
          <input
            type="number"
            min={5}
            max={10240}
            step={5}
            placeholder="KB"
            aria-label="Custom target file size in kilobytes"
            value={targetSizeKB ?? ""}
            onChange={(event) => {
              const raw = event.target.value.trim();
              if (!raw) {
                onTargetSizeKBChange(null);
                return;
              }
              const parsed = Number.parseInt(raw, 10);
              if (!Number.isNaN(parsed) && parsed >= 5) {
                onTargetSizeKBChange(parsed);
              }
            }}
            className="border-border bg-background text-foreground focus:border-brand w-20 rounded-lg border px-2 py-1 font-mono text-xs outline-none"
          />
          <span className="text-muted-foreground font-mono text-[11px]">
            KB
          </span>
        </label>
      </div>
    </div>
  );
};

export default ImageQualitySlider;
