import { cn } from "@/lib/utils";
import type { OutputFormat } from "@/types/image-compressor";
import { SlidersHorizontal } from "lucide-react";

interface ImageQualitySliderProps {
  value: number;
  outputFormat: OutputFormat;
  onQualityChange: (quality: number) => void;
  onFormatChange: (format: OutputFormat) => void;
}

const QUALITY_PRESETS = [
  { label: "Compact", value: 40 },
  { label: "Balanced", value: 60 },
  { label: "High", value: 80 },
  { label: "Max", value: 95 },
] as const;

const FORMAT_OPTIONS: {
  value: OutputFormat;
  label: string;
  hint: string;
}[] = [
  { value: "auto", label: "Auto", hint: "Keeps format · PNG → WebP" },
  { value: "webp", label: "WebP", hint: "Smallest size + transparency" },
  { value: "jpeg", label: "JPEG", hint: "Universal compatibility" },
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

const ImageQualitySlider = ({
  value,
  outputFormat,
  onQualityChange,
  onFormatChange,
}: ImageQualitySliderProps) => {
  const badge = getQualityBadge(value);
  const progressPercent = ((value - 10) / 90) * 100;
  const activeFormatHint =
    FORMAT_OPTIONS.find((option) => option.value === outputFormat)?.hint ?? "";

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
            </div>
          </div>

          <input
            id="image-quality-slider"
            type="range"
            className="quality-slider w-full cursor-pointer"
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
                const isSelected = value === preset.value;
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
              Higher = larger file
            </span>
          </div>
        </div>

        <div className="border-border space-y-2.5 border-t pt-4 md:min-w-[210px] md:border-t-0 md:border-l md:pt-0 md:pl-5">
          <span className="block text-sm font-semibold">Output Format</span>
          <div
            role="radiogroup"
            aria-label="Output format"
            className="bg-muted border-border grid grid-cols-3 gap-1 rounded-xl border p-1"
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
                    "cursor-pointer rounded-lg px-2.5 py-2 text-xs font-medium transition-colors",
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
    </div>
  );
};

export default ImageQualitySlider;
