import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import fs from "fs";
import path from "path";
import { defineConfig, loadEnv, type Plugin } from "vite";

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("vite-ui-theme")||"system";var d=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.remove("light","dark");r.classList.add(d?"dark":"light");r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

const THEME_INIT_STYLE = `html{background-color:#f1f3f8;background-color:oklch(0.962 0.005 255);color-scheme:light}html.dark{background-color:#0b0c10;background-color:oklch(0.135 0.006 260);color-scheme:dark}`;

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

function htmlHeadPlugin(clientId: string): Plugin {
  return {
    name: "inject-theme-and-adsense",
    transformIndexHtml(_html, ctx) {
      const isErrorPage = path.basename(ctx.filename) === "404.html";
      const tags: {
        tag: string;
        attrs?: Record<string, string | boolean>;
        children?: string;
        injectTo: "head-prepend" | "head";
      }[] = [
        {
          tag: "script",
          children: THEME_INIT_SCRIPT,
          injectTo: "head-prepend",
        },
        {
          tag: "style",
          children: THEME_INIT_STYLE,
          injectTo: "head-prepend",
        },
      ];

      if (clientId && !isErrorPage) {
        tags.push(
          {
            tag: "meta",
            attrs: { name: "google-adsense-account", content: clientId },
            injectTo: "head",
          },
          {
            tag: "script",
            attrs: {
              async: true,
              src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`,
              crossorigin: "anonymous",
            },
            injectTo: "head",
          }
        );
      }

      return tags;
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const adsenseClient = env.VITE_ADSENSE_CLIENT?.trim() ?? "";

  return {
    plugins: [
      react(),
      tailwindcss(),
      cleanUrlsPlugin(),
      htmlHeadPlugin(adsenseClient),
    ],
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
  };
});
