import type { OutputFormat } from "@/types/image-compressor";

export type FormatPageKey =
  | "compress-jpg"
  | "compress-png"
  | "png-to-webp"
  | "compress-webp";

export interface FormatToolSummary {
  key: FormatPageKey;
  href: string;
  shortName: string;
  subtitle: string;
  initialQuality: number;
  initialFormat: OutputFormat;
}

export const FORMAT_TOOL_SUMMARIES: FormatToolSummary[] = [
  {
    key: "compress-jpg",
    href: "/compress-jpg.html",
    shortName: "Compress JPG",
    subtitle:
      "Shrink camera photos, portraits, and product JPEGs by up to 75% right in your browser with zero server uploads and automatic EXIF metadata removal.",
    initialQuality: 70,
    initialFormat: "jpeg",
  },
  {
    key: "compress-png",
    href: "/compress-png.html",
    shortName: "Compress PNG",
    subtitle:
      "Shrink massive Retina screenshots, UI graphics, and transparent PNGs by 60–85% locally in your browser without uploading private files.",
    initialQuality: 70,
    initialFormat: "auto",
  },
  {
    key: "png-to-webp",
    href: "/png-to-webp.html",
    shortName: "PNG to WebP",
    subtitle:
      "Convert batches of PNG and JPEG images into lightweight WebP files right on your device—ideal for WordPress, Shopify, Next.js, and Google Core Web Vitals.",
    initialQuality: 75,
    initialFormat: "webp",
  },
  {
    key: "compress-webp",
    href: "/compress-webp.html",
    shortName: "Compress WebP",
    subtitle:
      "Re-optimize oversized or lossless WebP exports to leaner web-ready sizes directly in your browser with Smart Size Guard protection.",
    initialQuality: 60,
    initialFormat: "webp",
  },
];
