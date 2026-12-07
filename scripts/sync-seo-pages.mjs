import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const SITE_URL = "https://freeimagecompressor.space";
const GITHUB_URL = "https://github.com/Joshua-Adrab/image-compressor";
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const OG_IMAGE_ALT =
  "Free Image Compressor — 100% local JPG, PNG & WebP optimizer with Target KB mode and zero uploads";
const LASTMOD = "2026-12-07";

const TOOL_PAGES = [
  {
    key: "compress-jpg",
    title: "Compress JPG & JPEG Online Free — Reduce JPG File Size",
    description:
      "Compress JPG and JPEG photos up to 75% smaller right in your browser. 100% local, zero uploads, EXIF removal, and batch ZIP export.",
    appName: "Compress JPG & JPEG — Image Compressor",
    breadcrumb: "Compress JPG",
    priority: "0.95",
  },
  {
    key: "compress-png",
    title: "Compress PNG Online Free — Shrink PNG With Transparency",
    description:
      "Compress PNG screenshots and logos up to 85% smaller locally in your browser. Zero uploads, transparency preserved, batch ZIP export.",
    appName: "Compress PNG — Image Compressor",
    breadcrumb: "Compress PNG",
    priority: "0.95",
  },
  {
    key: "png-to-webp",
    title: "PNG to WebP Converter Free — Fast Local Batch Conversion",
    description:
      "Convert PNG and JPG images to lightweight WebP locally in your browser. Zero uploads, preserves transparency, and exports batch ZIPs.",
    appName: "PNG to WebP Converter — Image Compressor",
    breadcrumb: "PNG to WebP",
    priority: "0.95",
  },
  {
    key: "compress-webp",
    title: "Compress WebP Online Free — Reduce WebP File Size Locally",
    description:
      "Compress oversized WebP images locally in your browser with Smart Size Guard. Zero uploads, transparency preserved, batch ZIP export.",
    appName: "Compress WebP — Image Compressor",
    breadcrumb: "Compress WebP",
    priority: "0.95",
  },
  {
    key: "compress-image-to-20kb",
    title: "Compress Image to 20KB Online Free — 100% Local & Safe",
    description:
      "Compress JPG, PNG, and signature images under 20KB locally in your browser. Zero server uploads, automatic KB tuning, instant download.",
    appName: "Compress Image to 20KB — Image Compressor",
    breadcrumb: "Compress Image to 20 KB",
    priority: "0.92",
  },
  {
    key: "compress-image-to-50kb",
    title: "Compress Image to 50KB Online Free — Passport & Forms",
    description:
      "Shrink passport photos, ID scans, and form uploads under 50KB privately on-device. Zero uploads, EXIF stripped, instant JPG export.",
    appName: "Compress Image to 50KB — Image Compressor",
    breadcrumb: "Compress Image to 50 KB",
    priority: "0.92",
  },
  {
    key: "compress-image-to-100kb",
    title: "Compress Image to 100KB Online Free — Fast Local Tool",
    description:
      "Reduce JPG, PNG, and WebP photos under 100KB right in your browser. 100% local processing, zero uploads, sharp clarity, batch ZIP.",
    appName: "Compress Image to 100KB — Image Compressor",
    breadcrumb: "Compress Image to 100 KB",
    priority: "0.92",
  },
  {
    key: "compress-image-to-200kb",
    title: "Compress Image to 200KB Online Free — Web & E-Commerce",
    description:
      "Optimize hero banners, Shopify products, and photos under 200KB locally in your browser. Zero uploads, WebP & JPG, batch ZIP.",
    appName: "Compress Image to 200KB — Image Compressor",
    breadcrumb: "Compress Image to 200 KB",
    priority: "0.90",
  },
  {
    key: "compress-image-to-500kb",
    title: "Compress Image to 500KB Online Free — High-Res & Local",
    description:
      "Shrink DSLR photos, portfolios, and scans under 500KB with sharp detail right in your browser. 100% on-device privacy, zero uploads.",
    appName: "Compress Image to 500KB — Image Compressor",
    breadcrumb: "Compress Image to 500 KB",
    priority: "0.88",
  },
  {
    key: "compress-image-to-1mb",
    title: "Compress Image to 1MB Online Free — Shrink 4K Photos",
    description:
      "Reduce large 4K phone and camera photos under 1MB locally in your browser. Zero server uploads, strips EXIF, supports batch ZIP.",
    appName: "Compress Image to 1MB — Image Compressor",
    breadcrumb: "Compress Image to 1 MB",
    priority: "0.88",
  },
  {
    key: "jpg-to-webp",
    title: "JPG to WebP Converter Online Free — Fast Local Batch",
    description:
      "Convert JPG and JPEG photos to WebP up to 35% smaller locally in your browser. Zero uploads, boosts Core Web Vitals, batch ZIP export.",
    appName: "JPG to WebP Converter — Image Compressor",
    breadcrumb: "JPG to WebP",
    priority: "0.92",
  },
  {
    key: "webp-to-jpg",
    title: "WebP to JPG Converter Online Free — Instant Local Tool",
    description:
      "Convert WebP images into universally compatible JPG files directly in your browser. Zero server uploads, high quality, batch ZIP.",
    appName: "WebP to JPG Converter — Image Compressor",
    breadcrumb: "WebP to JPG",
    priority: "0.92",
  },
  {
    key: "webp-to-png",
    title: "WebP to PNG Converter Online Free — Keep Transparency",
    description:
      "Convert WebP logos and stickers to lossless PNG locally in your browser with alpha transparency preserved. Zero uploads, batch ZIP.",
    appName: "WebP to PNG Converter — Image Compressor",
    breadcrumb: "WebP to PNG",
    priority: "0.90",
  },
  {
    key: "png-to-jpg",
    title: "PNG to JPG Converter Online Free — Shrink PNG to JPEG",
    description:
      "Convert heavy PNG screenshots and photos into compact JPG files locally in your browser. Zero uploads, high quality, batch ZIP export.",
    appName: "PNG to JPG Converter — Image Compressor",
    breadcrumb: "PNG to JPG",
    priority: "0.92",
  },
  {
    key: "remove-exif-metadata",
    title: "Remove EXIF Metadata Online Free — Strip GPS Locally",
    description:
      "Strip GPS coordinates, camera info, and EXIF metadata from JPG, PNG, and WebP photos 100% locally in your browser. Zero server uploads.",
    appName: "Remove EXIF Metadata — Image Compressor",
    breadcrumb: "Remove EXIF Metadata",
    priority: "0.90",
  },
  {
    key: "bulk-image-compressor",
    title: "Bulk Image Compressor Online Free — Batch Optimize ZIP",
    description:
      "Compress dozens of JPG, PNG, and WebP images at once locally on your device. No file caps, zero uploads, one-click batch ZIP download.",
    appName: "Bulk Image Compressor — Image Compressor",
    breadcrumb: "Bulk Image Compressor",
    priority: "0.92",
  },
];

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function buildToolHtml(page) {
  const url = `${SITE_URL}/${page.key}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Free Image Compressor",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/logo.png`,
        sameAs: [GITHUB_URL],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Image Compressor",
        url: `${SITE_URL}/`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "WebApplication",
        "@id": `${url}#app`,
        name: page.appName,
        url,
        description: page.description,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Web, Windows, macOS, Linux, Android",
        browserRequirements: "Requires a modern browser with HTML5 Canvas support",
        inLanguage: "en",
        isAccessibleForFree: true,
        screenshot: OG_IMAGE,
        softwareHelp: `${SITE_URL}/guide`,
        sameAs: GITHUB_URL,
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.breadcrumb,
            item: url,
          },
        ],
      },
    ],
  };

  return `<!doctype html>
<html lang="en" data-page="${page.key}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <script src="/theme-init.js"></script>
    <title>${escapeHtml(page.title)}</title>
    <meta
      name="description"
      content="${escapeHtml(page.description)}"
    />
    <meta
      name="robots"
      content="index, follow, max-image-preview:large, max-snippet:-1"
    />
    <link rel="canonical" href="${url}" />
    <link rel="alternate" hreflang="en" href="${url}" />
    <link rel="alternate" hreflang="x-default" href="${url}" />
    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
    <link rel="apple-touch-icon" href="/logo180.png" />
    <link rel="manifest" href="/manifest.json" />
    <meta
      name="theme-color"
      content="#f1f3f8"
      media="(prefers-color-scheme: light)"
    />
    <meta
      name="theme-color"
      content="#11131a"
      media="(prefers-color-scheme: dark)"
    />

    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_US" />
    <meta property="og:site_name" content="Image Compressor" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${escapeHtml(page.title)}" />
    <meta property="og:description" content="${escapeHtml(page.description)}" />
    <meta property="og:image" content="${OG_IMAGE}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(page.title)}" />
    <meta
      name="twitter:description"
      content="${escapeHtml(page.description)}"
    />
    <meta name="twitter:image" content="${OG_IMAGE}" />
    <meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />

    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)
  .split("\n")
  .map((line) => `      ${line}`)
  .join("\n")}
    </script>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/pages/page-main.tsx"></script>
  </body>
</html>
`;
}

// 1. Write all 16 tool HTML entries
for (const page of TOOL_PAGES) {
  const outPath = path.join(rootDir, `${page.key}.html`);
  fs.writeFileSync(outPath, buildToolHtml(page), "utf8");
}

// 2. Write complete public/sitemap.xml covering all 22 indexable URLs
const sitemapEntries = [
  { loc: `${SITE_URL}/`, changefreq: "weekly", priority: "1.0" },
  ...TOOL_PAGES.map((p) => ({
    loc: `${SITE_URL}/${p.key}`,
    changefreq: "weekly",
    priority: p.priority,
  })),
  { loc: `${SITE_URL}/guide`, changefreq: "monthly", priority: "0.9" },
  { loc: `${SITE_URL}/about`, changefreq: "monthly", priority: "0.7" },
  { loc: `${SITE_URL}/contact`, changefreq: "monthly", priority: "0.6" },
  { loc: `${SITE_URL}/privacy-policy`, changefreq: "yearly", priority: "0.5" },
  {
    loc: `${SITE_URL}/terms-of-service`,
    changefreq: "yearly",
    priority: "0.5",
  },
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries
  .map(
    (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(rootDir, "public", "sitemap.xml"), sitemapXml, "utf8");

// 3. Write public/llms.txt for AI Overviews / LLM Search discovery (GEO)
const llmsTxt = `# Free Image Compressor

> Free, open-source, 100% client-side image compression and format conversion web app. All processing runs locally in the user's browser memory using HTML5 Canvas encoders with zero server uploads, zero file limits, offline PWA support, EXIF metadata removal, Target Size (KB) binary-search compression, and batch ZIP export.

- Website: ${SITE_URL}/
- Source Code (MIT License): ${GITHUB_URL}
- Privacy Guarantee: Zero files are ever uploaded, transmitted, or stored on external servers.
- Supported Input Formats: JPG, JPEG, PNG, WebP
- Supported Output Formats: Auto (keeps JPG/WebP, converts PNG to WebP with transparency), WebP, JPEG, PNG
- Key Capabilities: Manual quality presets (Compact 40%, Balanced 60%, High 80%, Max 95%), exact Target Size KB mode (5 KB to 10,240 KB), Smart Size Guard fallback, clipboard paste (Ctrl+V / Cmd+V), unlimited batch processing, and one-click ZIP archive export.

## Core Tools

- [Online Image Compressor](${SITE_URL}/): Main local JPG, PNG, and WebP compressor with Target KB mode and batch ZIP download.
- [Compress JPG & JPEG](${SITE_URL}/compress-jpg): Local JPEG photo optimizer with automatic EXIF/GPS stripping.
- [Compress PNG](${SITE_URL}/compress-png): Local PNG compressor preserving alpha transparency via smart WebP encoding.
- [Compress WebP](${SITE_URL}/compress-webp): Re-optimize oversized or lossless WebP images with Smart Size Guard.
- [Bulk Image Compressor](${SITE_URL}/bulk-image-compressor): Batch-compress dozens of images locally and export one ZIP archive.
- [Remove EXIF Metadata](${SITE_URL}/remove-exif-metadata): Strip hidden GPS coordinates and camera EXIF data privately on-device.

## Compress Image to Exact File Size (KB / MB)

- [Compress Image to 20 KB](${SITE_URL}/compress-image-to-20kb): For signatures, exam portals, and strict upload limits.
- [Compress Image to 50 KB](${SITE_URL}/compress-image-to-50kb): For passport photos, visa applications, and government ID forms.
- [Compress Image to 100 KB](${SITE_URL}/compress-image-to-100kb): For job applications, certificates, and fast web cards.
- [Compress Image to 200 KB](${SITE_URL}/compress-image-to-200kb): For Shopify product galleries, WordPress banners, and Core Web Vitals.
- [Compress Image to 500 KB](${SITE_URL}/compress-image-to-500kb): For crisp high-resolution portfolios and document scans.
- [Compress Image to 1 MB](${SITE_URL}/compress-image-to-1mb): For shrinking 4K smartphone and DSLR photos under 1 MB.

## Format Converters

- [PNG to WebP Converter](${SITE_URL}/png-to-webp): Batch-convert PNG graphics to lightweight WebP with transparency kept.
- [JPG to WebP Converter](${SITE_URL}/jpg-to-webp): Convert JPEG photos to next-gen WebP 25–35% smaller for faster LCP.
- [WebP to JPG Converter](${SITE_URL}/webp-to-jpg): Convert WebP files into universally compatible JPGs locally.
- [WebP to PNG Converter](${SITE_URL}/webp-to-png): Convert WebP stickers and logos to lossless transparent PNGs.
- [PNG to JPG Converter](${SITE_URL}/png-to-jpg): Turn heavy PNG screenshots into compact JPGs.

## Documentation & Trust

- [Web Image Optimization Guide](${SITE_URL}/guide): Technical guide to lossy vs. lossless codecs, WebP vs. JPEG vs. PNG, and Core Web Vitals LCP.
- [About Image Compressor](${SITE_URL}/about): Architecture, privacy commitment, and open-source verification.
- [Privacy Policy](${SITE_URL}/privacy-policy): On-device processing guarantees and storage disclosures.
- [Terms of Service](${SITE_URL}/terms-of-service): Usage terms and ownership rights.
- [Contact & Support](${SITE_URL}/contact): Bug reports, feedback, and legal inquiries.
`;
fs.writeFileSync(path.join(rootDir, "public", "llms.txt"), llmsTxt, "utf8");

console.log(
  `Synced ${TOOL_PAGES.length} tool HTML pages, ${sitemapEntries.length} sitemap URLs, and public/llms.txt.`
);
