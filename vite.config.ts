import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";

const PAGE_SLUGS = [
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
  "guide",
  "about",
  "privacy-policy",
  "terms-of-service",
  "contact",
  "404",
] as const;

const CLEAN_URL_PAGES = new Set<string>(PAGE_SLUGS);

function cleanUrlsPlugin(): Plugin {
  const rewriteCleanUrl = (
    req: { url?: string },
    _res: unknown,
    next: () => void
  ) => {
    if (req.url) {
      const [pathname, query] = req.url.split("?");
      const slug = pathname.replace(/^\/+|\/+$/g, "");
      if (CLEAN_URL_PAGES.has(slug)) {
        req.url = `/${slug}.html${query ? `?${query}` : ""}`;
      }
    }
    next();
  };

  return {
    name: "clean-urls",
    configureServer(server) {
      server.middlewares.use(rewriteCleanUrl);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewriteCleanUrl);
      server.middlewares.use((req, res, next) => {
        const pathname = (req.url ?? "/").split("?")[0];
        if (pathname === "/" || pathname.startsWith("/assets/")) {
          next();
          return;
        }
        const distDir = path.resolve(__dirname, "dist");
        const candidate = path.resolve(distDir, pathname.replace(/^\/+/, ""));
        if (
          candidate.startsWith(`${distDir}${path.sep}`) &&
          fs.existsSync(candidate) &&
          fs.statSync(candidate).isFile()
        ) {
          next();
          return;
        }
        const notFoundPath = path.join(distDir, "404.html");
        if (fs.existsSync(notFoundPath)) {
          res.statusCode = 404;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(fs.readFileSync(notFoundPath, "utf8"));
          return;
        }
        next();
      });
    },
  };
}

const htmlInputs: Record<string, string> = {
  main: path.resolve(__dirname, "index.html"),
  ...Object.fromEntries(
    PAGE_SLUGS.map((slug) => [slug, path.resolve(__dirname, `${slug}.html`)])
  ),
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), cleanUrlsPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    open: true,
  },
  build: {
    target: "esnext",
    minify: "esbuild",
    sourcemap: false,
    rollupOptions: {
      input: htmlInputs,
      output: {
        experimentalMinChunkSize: 15000,
      },
      treeshake: true,
    },
  },
});
