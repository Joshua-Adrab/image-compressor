import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build, loadEnv } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const assetsDir = path.join(distDir, "assets");
const ssrOutDir = path.join(rootDir, ".ssr-tmp");

const DEFAULT_SITE_URL = "https://freeimagecompressor.space";

const TOOL_KEYS = [
  "compress-jpg",
  "compress-png",
  "png-to-webp",
  "compress-webp",
  "compress-image-to-20kb",
  "compress-image-to-50kb",
  "compress-image-to-100kb",
  "compress-image-to-200kb",
  "compress-image-to-500kb",
  "compress-image-to-1mb",
  "jpg-to-webp",
  "webp-to-jpg",
  "webp-to-png",
  "png-to-jpg",
  "remove-exif-metadata",
  "bulk-image-compressor",
];

const PAGES = [
  { file: "index.html", key: "home", chunkPrefix: null },
  ...TOOL_KEYS.map((key) => ({
    file: `${key}.html`,
    key,
    chunkPrefix: "format-landing-page-",
  })),
  { file: "guide.html", key: "guide", chunkPrefix: "guide-page-" },
  { file: "about.html", key: "about", chunkPrefix: "about-page-" },
  {
    file: "privacy-policy.html",
    key: "privacy",
    chunkPrefix: ["privacy-policy-page-", "terms-of-service-page-"],
  },
  {
    file: "terms-of-service.html",
    key: "terms",
    chunkPrefix: "terms-of-service-page-",
  },
  { file: "contact.html", key: "contact", chunkPrefix: "contact-page-" },
  { file: "404.html", key: "not-found", chunkPrefix: "not-found-page-" },
];

const env = loadEnv("production", rootDir, "");
const configuredSiteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL)
  .trim()
  .replace(/\/+$/, "");

const builtAssets = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];

function findChunkAsset(prefix) {
  if (!prefix) {
    return null;
  }
  const prefixes = Array.isArray(prefix) ? prefix : [prefix];
  for (const p of prefixes) {
    const match = builtAssets.find(
      (name) => name.startsWith(p) && name.endsWith(".js")
    );
    if (match) {
      return `/assets/${match}`;
    }
  }
  return null;
}

try {
  await build({
    root: rootDir,
    logLevel: "silent",
    build: {
      ssr: path.join(rootDir, "src", "ssg", "render.tsx"),
      outDir: ssrOutDir,
      emptyOutDir: true,
      minify: false,
      rollupOptions: {
        output: {
          entryFileNames: "render.mjs",
        },
      },
    },
  });

  const ssrEntry = pathToFileURL(path.join(ssrOutDir, "render.mjs")).href;
  const { renderPageHtml } = await import(ssrEntry);

  for (const { file, key, chunkPrefix } of PAGES) {
    const htmlPath = path.join(distDir, file);
    if (!fs.existsSync(htmlPath)) {
      throw new Error(`Expected built HTML file not found: ${htmlPath}`);
    }

    let html = fs.readFileSync(htmlPath, "utf8");
    const appHtml = renderPageHtml(key);

    if (!html.includes('<div id="root"></div>')) {
      throw new Error(`Missing <div id="root"></div> mount point in ${file}`);
    }

    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`
    );

    // Preload the page's lazy JS chunk in parallel with page-main.js to eliminate hydration waterfalls.
    const chunkHref = findChunkAsset(chunkPrefix);
    if (chunkHref && !html.includes(`href="${chunkHref}"`)) {
      html = html.replace(
        "</head>",
        `    <link rel="modulepreload" crossorigin href="${chunkHref}" />\n  </head>`
      );
    }

    if (configuredSiteUrl !== DEFAULT_SITE_URL) {
      html = html.replaceAll(DEFAULT_SITE_URL, configuredSiteUrl);
    }

    fs.writeFileSync(htmlPath, html, "utf8");
  }

  if (configuredSiteUrl !== DEFAULT_SITE_URL) {
    for (const staticFile of ["robots.txt", "sitemap.xml", "llms.txt"]) {
      const targetPath = path.join(distDir, staticFile);
      if (fs.existsSync(targetPath)) {
        const content = fs
          .readFileSync(targetPath, "utf8")
          .replaceAll(DEFAULT_SITE_URL, configuredSiteUrl);
        fs.writeFileSync(targetPath, content, "utf8");
      }
    }
  }

  // Stamp dist/sw.js with versioned cache name and core precache shell assets for real offline PWA support.
  const swPath = path.join(distDir, "sw.js");
  if (fs.existsSync(swPath)) {
    const builtIndexHtml = fs.readFileSync(
      path.join(distDir, "index.html"),
      "utf8"
    );
    const indexRefs = [
      ...builtIndexHtml.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g),
    ].map((m) => m[1]);

    const coreAssets = builtAssets
      .filter(
        (name) =>
          name.endsWith(".css") ||
          name.startsWith("main-") ||
          name.startsWith("page-main-") ||
          name.startsWith("client-") ||
          name.startsWith("page-layout-") ||
          name.startsWith("format-landing-page-") ||
          name.startsWith("compressor.esm-") ||
          name.startsWith("jszip.min-")
      )
      .map((name) => `/assets/${name}`);

    const precacheUrls = [
      ...new Set([
        "/",
        "/theme-init.js",
        "/manifest.json",
        "/logo.svg",
        ...indexRefs,
        ...coreAssets,
      ]),
    ];
    const buildHash = crypto
      .createHash("sha256")
      .update(precacheUrls.join("|"))
      .digest("hex")
      .slice(0, 10);

    const swSource = fs
      .readFileSync(swPath, "utf8")
      .replace("__SW_CACHE_NAME__", `image-compressor-${buildHash}`)
      .replace("__SW_PRECACHE_URLS__", JSON.stringify(precacheUrls, null, 2));
    fs.writeFileSync(swPath, swSource, "utf8");
  }

  console.log(`Pre-rendered ${PAGES.length} static HTML pages into dist/`);
} finally {
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}
