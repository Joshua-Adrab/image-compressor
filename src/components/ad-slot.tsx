import { isTauri } from "@/lib/platform";
import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface AdSlotProps {
  slot?: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}

const ADSENSE_CLIENT = import.meta.env.VITE_ADSENSE_CLIENT?.trim() ?? "";

const AdSlot = ({ slot, format = "auto", className }: AdSlotProps) => {
  const pushedRef = useRef(false);
  const resolvedSlot = slot?.trim() ?? "";
  const isEnabled = !isTauri() && Boolean(ADSENSE_CLIENT && resolvedSlot);

  useEffect(() => {
    if (!isEnabled || pushedRef.current) {
      return;
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // Ignore if AdSense script is blocked or not loaded yet.
    }
  }, [isEnabled]);

  if (!isEnabled) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={cn(
        "bg-card border-border my-8 flex min-h-[116px] flex-col items-center justify-center rounded-2xl border p-3 text-center shadow-2xs",
        className
      )}
    >
      <span className="text-muted-foreground mb-1.5 text-[10px] font-medium tracking-wider uppercase">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block w-full"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={resolvedSlot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
};

export default AdSlot;
