import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { defineConfig, type Plugin } from "vite";

const CLEAN_URL_PAGES = new Set([
  "compress-jpg",
  "compress-png",
  "png-to-webp",
  "compress-webp",
  "guide",
  "about",
  "privacy-policy",
  "terms-of-service",
  "contact",
  "404",
]);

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
        input: {
          main: path.resolve(__dirname, "index.html"),
          compressJpg: path.resolve(__dirname, "compress-jpg.html"),
          compressPng: path.resolve(__dirname, "compress-png.html"),
          pngToWebp: path.resolve(__dirname, "png-to-webp.html"),
          compressWebp: path.resolve(__dirname, "compress-webp.html"),
          guide: path.resolve(__dirname, "guide.html"),
          about: path.resolve(__dirname, "about.html"),
          privacyPolicy: path.resolve(__dirname, "privacy-policy.html"),
          termsOfService: path.resolve(__dirname, "terms-of-service.html"),
          contact: path.resolve(__dirname, "contact.html"),
          notFound: path.resolve(__dirname, "404.html"),
        },
        output: {
          experimentalMinChunkSize: 15000,
        },
      treeshake: true,
    },
  },
});
