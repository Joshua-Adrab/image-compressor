import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build, loadEnv } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrOutDir = path.join(rootDir, ".ssr-tmp");

const DEFAULT_SITE_URL = "https://freeimagecompressor.space";

const PAGES = [
  { file: "index.html", key: "home" },
  { file: "compress-jpg.html", key: "compress-jpg" },
  { file: "compress-png.html", key: "compress-png" },
  { file: "png-to-webp.html", key: "png-to-webp" },
  { file: "compress-webp.html", key: "compress-webp" },
  { file: "guide.html", key: "guide" },
  { file: "about.html", key: "about" },
  { file: "privacy-policy.html", key: "privacy" },
  { file: "terms-of-service.html", key: "terms" },
  { file: "contact.html", key: "contact" },
  { file: "404.html", key: "not-found" },
];

const env = loadEnv("production", rootDir, "");
const configuredSiteUrl = (env.VITE_SITE_URL || DEFAULT_SITE_URL)
  .trim()
  .replace(/\/+$/, "");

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

  for (const { file, key } of PAGES) {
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

    if (configuredSiteUrl !== DEFAULT_SITE_URL) {
      html = html.replaceAll(DEFAULT_SITE_URL, configuredSiteUrl);
    }

    fs.writeFileSync(htmlPath, html, "utf8");
  }

  if (configuredSiteUrl !== DEFAULT_SITE_URL) {
    for (const staticFile of ["robots.txt", "sitemap.xml"]) {
      const targetPath = path.join(distDir, staticFile);
      if (fs.existsSync(targetPath)) {
        const content = fs
          .readFileSync(targetPath, "utf8")
          .replaceAll(DEFAULT_SITE_URL, configuredSiteUrl);
        fs.writeFileSync(targetPath, content, "utf8");
      }
    }
  }

  console.log(`Pre-rendered ${PAGES.length} static HTML pages into dist/`);
} finally {
  fs.rmSync(ssrOutDir, { recursive: true, force: true });
}
