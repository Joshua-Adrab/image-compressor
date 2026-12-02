interface LoadingSpinnerProps {
  compressProgress: number;
}

const LoadingSpinner = ({ compressProgress }: LoadingSpinnerProps) => {
  const clampedProgress = Math.min(100, Math.max(0, compressProgress));

  return (
    <div
      className="bg-card border-border w-full max-w-md space-y-3 rounded-2xl border p-5 shadow-sm"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="relative size-4 shrink-0" aria-hidden="true">
            <div className="border-muted-foreground/20 size-4 rounded-full border-2" />
            <div className="border-t-brand absolute inset-0 size-4 animate-spin rounded-full border-2 border-transparent" />
          </div>
          <span className="text-sm font-medium">
            {clampedProgress === 100
              ? "Finalizing ZIP archive..."
              : "Compressing images..."}
          </span>
        </div>
        <span className="text-muted-foreground font-mono text-xs font-semibold tabular-nums">
          {clampedProgress}%
        </span>
      </div>

      <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
        <div
          className="from-brand to-success h-full origin-left rounded-full bg-gradient-to-r transition-transform duration-300 ease-out"
          style={{ transform: `scaleX(${clampedProgress / 100})` }}
        />
      </div>
    </div>
  );
};

export default LoadingSpinner;
