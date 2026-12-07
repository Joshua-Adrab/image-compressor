import type { OutputFormat } from "@/types/image-compressor";

export type ToolPageKey =
  | "compress-jpg"
  | "compress-png"
  | "png-to-webp"
  | "compress-webp"
  | "compress-image-to-20kb"
  | "compress-image-to-50kb"
  | "compress-image-to-100kb"
  | "compress-image-to-200kb"
  | "compress-image-to-500kb"
  | "compress-image-to-1mb"
  | "jpg-to-webp"
  | "webp-to-jpg"
  | "webp-to-png"
  | "png-to-jpg"
  | "remove-exif-metadata"
  | "bulk-image-compressor";

export type FormatPageKey = ToolPageKey;

export interface FormatToolSummary {
  key: ToolPageKey;
  category: "format" | "target-size" | "converter";
  href: string;
  shortName: string;
  subtitle: string;
  initialQuality: number;
  initialFormat: OutputFormat;
  initialTargetSizeKB?: number | null;
  badgeText: string;
}

export const FORMAT_TOOL_SUMMARIES: FormatToolSummary[] = [
  {
    key: "compress-jpg",
    category: "format",
    href: "/compress-jpg",
    shortName: "Compress JPG",
    subtitle:
      "Shrink camera photos, portraits, and product JPEGs by up to 75% right in your browser with automatic EXIF metadata removal.",
    initialQuality: 70,
    initialFormat: "jpeg",
    badgeText: "JPEG · 70%",
  },
  {
    key: "compress-png",
    category: "format",
    href: "/compress-png",
    shortName: "Compress PNG",
    subtitle:
      "Shrink bulky Retina screenshots, UI graphics, and transparent PNGs by 60–85% locally without uploading private files.",
    initialQuality: 70,
    initialFormat: "auto",
    badgeText: "AUTO · 70%",
  },
  {
    key: "png-to-webp",
    category: "format",
    href: "/png-to-webp",
    shortName: "PNG to WebP",
    subtitle:
      "Convert batches of PNG and JPEG images into lightweight WebP files right on your device with transparency preserved.",
    initialQuality: 75,
    initialFormat: "webp",
    badgeText: "WEBP · 75%",
  },
  {
    key: "compress-webp",
    category: "format",
    href: "/compress-webp",
    shortName: "Compress WebP",
    subtitle:
      "Re-optimize oversized or lossless WebP exports to leaner web-ready sizes with automatic Smart Size Guard protection.",
    initialQuality: 60,
    initialFormat: "webp",
    badgeText: "WEBP · 60%",
  },
];

export const TARGET_SIZE_TOOL_SUMMARIES: FormatToolSummary[] = [
  {
    key: "compress-image-to-20kb",
    category: "target-size",
    href: "/compress-image-to-20kb",
    shortName: "Compress to 20 KB",
    subtitle:
      "Shrink signatures, thumbnails, and strict portal photos under 20 KB locally with zero uploads.",
    initialQuality: 55,
    initialFormat: "jpeg",
    initialTargetSizeKB: 20,
    badgeText: "Target ≤ 20 KB",
  },
  {
    key: "compress-image-to-50kb",
    category: "target-size",
    href: "/compress-image-to-50kb",
    shortName: "Compress to 50 KB",
    subtitle:
      "Optimize passport photos, ID scans, and government application uploads under 50 KB privately on-device.",
    initialQuality: 60,
    initialFormat: "jpeg",
    initialTargetSizeKB: 50,
    badgeText: "Target ≤ 50 KB",
  },
  {
    key: "compress-image-to-100kb",
    category: "target-size",
    href: "/compress-image-to-100kb",
    shortName: "Compress to 100 KB",
    subtitle:
      "Fit job applications, visa portraits, and blog graphics cleanly under 100 KB without server queues.",
    initialQuality: 65,
    initialFormat: "jpeg",
    initialTargetSizeKB: 100,
    badgeText: "Target ≤ 100 KB",
  },
  {
    key: "compress-image-to-200kb",
    category: "target-size",
    href: "/compress-image-to-200kb",
    shortName: "Compress to 200 KB",
    subtitle:
      "Prepare crisp Shopify, WordPress, and CMS hero images under 200 KB for fast Core Web Vitals.",
    initialQuality: 70,
    initialFormat: "auto",
    initialTargetSizeKB: 200,
    badgeText: "Target ≤ 200 KB",
  },
  {
    key: "compress-image-to-500kb",
    category: "target-size",
    href: "/compress-image-to-500kb",
    shortName: "Compress to 500 KB",
    subtitle:
      "Keep high-resolution banners, portfolios, and document scans sharp while staying strictly below 500 KB.",
    initialQuality: 75,
    initialFormat: "auto",
    initialTargetSizeKB: 500,
    badgeText: "Target ≤ 500 KB",
  },
  {
    key: "compress-image-to-1mb",
    category: "target-size",
    href: "/compress-image-to-1mb",
    shortName: "Compress to 1 MB",
    subtitle:
      "Reduce 4K camera photos and multi-megabyte exports below 1 MB for email, portals, and fast web delivery.",
    initialQuality: 80,
    initialFormat: "auto",
    initialTargetSizeKB: 1024,
    badgeText: "Target ≤ 1 MB",
  },
];

export const CONVERTER_TOOL_SUMMARIES: FormatToolSummary[] = [
  {
    key: "jpg-to-webp",
    category: "converter",
    href: "/jpg-to-webp",
    shortName: "JPG to WebP",
    subtitle:
      "Convert JPEG photos into next-gen WebP files 25–35% smaller for faster LCP and Core Web Vitals.",
    initialQuality: 75,
    initialFormat: "webp",
    badgeText: "JPG → WEBP",
  },
  {
    key: "webp-to-jpg",
    category: "converter",
    href: "/webp-to-jpg",
    shortName: "WebP to JPG",
    subtitle:
      "Convert WebP images into universally compatible JPG files locally for legacy apps, email, and print.",
    initialQuality: 85,
    initialFormat: "jpeg",
    badgeText: "WEBP → JPG",
  },
  {
    key: "webp-to-png",
    category: "converter",
    href: "/webp-to-png",
    shortName: "WebP to PNG",
    subtitle:
      "Convert WebP graphics to lossless PNG with full alpha transparency preserved right in your browser.",
    initialQuality: 95,
    initialFormat: "png",
    badgeText: "WEBP → PNG",
  },
  {
    key: "png-to-jpg",
    category: "converter",
    href: "/png-to-jpg",
    shortName: "PNG to JPG",
    subtitle:
      "Turn heavy PNG screenshots and photos into compact, universally accepted JPG files in one batch.",
    initialQuality: 85,
    initialFormat: "jpeg",
    badgeText: "PNG → JPG",
  },
  {
    key: "remove-exif-metadata",
    category: "converter",
    href: "/remove-exif-metadata",
    shortName: "Remove EXIF Data",
    subtitle:
      "Strip hidden GPS coordinates, camera serial numbers, and EXIF tags locally before sharing photos online.",
    initialQuality: 92,
    initialFormat: "auto",
    badgeText: "EXIF Strip · 92%",
  },
  {
    key: "bulk-image-compressor",
    category: "converter",
    href: "/bulk-image-compressor",
    shortName: "Bulk Compressor",
    subtitle:
      "Compress dozens of JPG, PNG, and WebP images simultaneously on-device and export one clean ZIP archive.",
    initialQuality: 65,
    initialFormat: "auto",
    badgeText: "Batch + ZIP",
  },
];

export const ALL_TOOL_SUMMARIES: FormatToolSummary[] = [
  ...FORMAT_TOOL_SUMMARIES,
  ...TARGET_SIZE_TOOL_SUMMARIES,
  ...CONVERTER_TOOL_SUMMARIES,
];

const TOOL_KEY_SET: ReadonlySet<string> = new Set(
  ALL_TOOL_SUMMARIES.map((tool) => tool.key)
);

export function isToolPageKey(key: string | undefined): key is ToolPageKey {
  return Boolean(key && TOOL_KEY_SET.has(key));
}
