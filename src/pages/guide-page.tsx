import AdSlot from "@/components/ad-slot";
import PageLayout from "@/components/page-layout";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";

const TOC_ITEMS = [
  { href: "#why-image-size-matters", label: "Why Image Size Matters for SEO" },
  { href: "#lossy-vs-lossless", label: "Lossy vs. Lossless Compression" },
  { href: "#format-decision-matrix", label: "JPEG vs. PNG vs. WebP Matrix" },
  { href: "#quality-tuning", label: "Choosing the Right Quality Percentage" },
  {
    href: "#recompression-trap",
    label: "Why Re-Compression Can Inflate Files",
  },
  {
    href: "#pre-publish-checklist",
    label: "Pre-Publish Optimization Checklist",
  },
] as const;

const CHECKLIST_ITEMS = [
  "Resize source images close to their maximum rendered display dimensions before compressing (e.g., 1600px wide for hero banners, 800–1200px for article photos).",
  "Convert bulky PNG screenshots and transparent UI graphics to WebP (Auto or WebP mode) to cut payloads by 60–85%.",
  "Target under 150 KB for above-the-fold hero images and under 80 KB for in-article graphics to protect Largest Contentful Paint (LCP).",
  "Use Balanced (60%) quality for standard blog and marketing pages, and High (80%) for detailed e-commerce product galleries.",
  "Verify visual crispness on text, skin tones, and subtle gradients using the built-in full-resolution lightbox preview before exporting.",
  "Add descriptive alt text and explicit width/height attributes in HTML so browsers reserve layout space and avoid Cumulative Layout Shift (CLS).",
] as const;

const GuidePage = () => {
  return (
    <PageLayout activePage="guide">
      <article className="mx-auto max-w-3xl py-10">
        <nav
          aria-label="Breadcrumb"
          className="text-muted-foreground mb-5 flex items-center gap-1.5 text-xs"
        >
          <a href="/" className="hover:text-brand transition-colors">
            Home
          </a>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-foreground font-medium">
            Image Optimization Guide
          </span>
        </nav>

        <header className="space-y-3">
          <span className="bg-brand/12 text-brand border-brand/25 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            Technical Guide · Updated December 2026
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            The Complete Guide to Web Image Optimization &amp; Compression
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            Images routinely account for 50% to 75% of total downloaded bytes on
            modern web pages. This guide explains how image codecs work, how
            compression boosts Google Core Web Vitals, and how to pick the ideal
            format and quality level for every asset.
          </p>
        </header>

        <nav
          aria-label="Table of contents"
          className="bg-card border-border my-8 rounded-2xl border p-5 shadow-xs"
        >
          <h2 className="text-sm font-semibold tracking-tight">
            In This Guide
          </h2>
          <ol className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            {TOC_ITEMS.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted-foreground hover:text-brand inline-flex items-center gap-2 transition-colors"
                >
                  <span className="font-mono text-xs font-semibold opacity-70">
                    0{index + 1}.
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="space-y-10 text-sm leading-7 sm:text-base">
          <section id="why-image-size-matters" className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              1. Why Image File Size Directly Impacts SEO &amp; Core Web Vitals
            </h2>
            <p className="text-muted-foreground">
              Google uses{" "}
              <strong className="text-foreground">Core Web Vitals</strong> as a
              page experience signal for search rankings. Among those metrics,{" "}
              <strong className="text-foreground">
                Largest Contentful Paint (LCP)
              </strong>{" "}
              measures how quickly the primary visible element—most often a hero
              banner or featured product photograph—finishes rendering. To score
              in the green zone, LCP must complete within{" "}
              <strong className="text-foreground">2.5 seconds</strong> on mobile
              connections.
            </p>
            <p className="text-muted-foreground">
              An uncompressed 3.5 MB camera photo or 1.8 MB Retina screenshot
              alone can consume the entire mobile loading budget before fonts
              and scripts even finish downloading. Compressing that same asset
              to a 140 KB WebP file reduces network transfer time by more than
              90%, lowering bounce rates, improving crawl efficiency, and
              cutting CDN bandwidth costs. Need a guaranteed portal or LCP size
              ceiling? Use our{" "}
              <a
                href="/compress-image-to-100kb"
                className="text-brand font-medium underline underline-offset-4"
              >
                100 KB
              </a>{" "}
              or{" "}
              <a
                href="/compress-image-to-200kb"
                className="text-brand font-medium underline underline-offset-4"
              >
                200 KB
              </a>{" "}
              target-size presets.
            </p>
            <figure className="bg-card border-border mt-4 overflow-hidden rounded-2xl border p-2 shadow-xs">
              <img
                src="/images/compression-benchmark.png"
                alt="File size savings benchmarks comparing PNG to WebP, camera JPEG compression, and 50 KB portal target compression"
                width={1200}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl"
              />
              <figcaption className="text-muted-foreground px-2 pt-2 pb-1 text-center text-xs">
                Measured browser-side file size reductions across screenshots,
                camera photos, and 50 KB / 100 KB portal targets.
              </figcaption>
            </figure>
          </section>

          <section id="lossy-vs-lossless" className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              2. Lossy vs. Lossless Compression Explained
            </h2>
            <p className="text-muted-foreground">
              Every image compression algorithm falls into one of two
              fundamental categories:
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="bg-card border-border rounded-2xl border p-4 shadow-2xs">
                <h3 className="text-foreground text-base font-semibold">
                  Lossless Compression
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  Re-packs pixel data mathematically (similar to ZIP archives)
                  so every decoded pixel is bit-for-bit identical to the source.
                  Ideal for archival masters, medical imagery, and crisp flat
                  diagrams, though typical web savings plateau around 10–30%.
                </p>
              </div>
              <div className="bg-card border-border rounded-2xl border p-4 shadow-2xs">
                <h3 className="text-foreground text-base font-semibold">
                  Lossy Compression
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  Exploits human visual perception—such as higher sensitivity to
                  brightness than fine color shifts (chroma subsampling) and
                  subtle high-frequency detail—to discard imperceptible data.
                  Routinely achieves 60–85% smaller files at nearly identical
                  visual fidelity.
                </p>
              </div>
            </div>
          </section>

          <section id="format-decision-matrix" className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              3. Choosing Between JPEG, PNG, and WebP
            </h2>
            <p className="text-muted-foreground">
              Modern browsers across Chrome, Safari, Firefox, and Edge support
              WebP natively (over 97% global browser coverage). Here is how to
              choose the best output format inside{" "}
              <a
                href="/#compressor"
                className="text-brand font-medium underline underline-offset-4"
              >
                Image Compressor
              </a>
              :
            </p>
            <ul className="text-muted-foreground list-disc space-y-2 pl-5">
              <li>
                <strong className="text-foreground">Choose Auto Mode</strong>{" "}
                for mixed uploads: JPEG and WebP files keep their native format,
                while heavy PNGs automatically convert to lossy WebP with full
                alpha transparency intact.
              </li>
              <li>
                <strong className="text-foreground">Choose WebP</strong> when
                publishing to websites, blogs, documentation, or modern apps—try
                our{" "}
                <a
                  href="/png-to-webp"
                  className="text-brand font-medium underline underline-offset-4"
                >
                  PNG to WebP
                </a>{" "}
                or{" "}
                <a
                  href="/jpg-to-webp"
                  className="text-brand font-medium underline underline-offset-4"
                >
                  JPG to WebP
                </a>{" "}
                converters. WebP outperforms JPEG by roughly 25–35% at
                comparable perceptual quality and shrinks transparent PNGs
                dramatically.
              </li>
              <li>
                <strong className="text-foreground">Choose JPEG</strong> when
                you need universal compatibility with legacy email clients,
                older print portals, government forms, or desktop viewers that
                explicitly require{" "}
                <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-xs">
                  .jpg
                </code>{" "}
                files (see{" "}
                <a
                  href="/compress-jpg"
                  className="text-brand font-medium underline underline-offset-4"
                >
                  Compress JPG
                </a>
                ,{" "}
                <a
                  href="/webp-to-jpg"
                  className="text-brand font-medium underline underline-offset-4"
                >
                  WebP to JPG
                </a>
                , or{" "}
                <a
                  href="/compress-image-to-50kb"
                  className="text-brand font-medium underline underline-offset-4"
                >
                  Compress to 50 KB
                </a>
                ).
              </li>
            </ul>
          </section>

          <section id="quality-tuning" className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              4. Finding Your Optimal Quality Percentage
            </h2>
            <p className="text-muted-foreground">
              File size does not grow linearly with quality. Moving from{" "}
              <strong className="text-foreground">80% to 100%</strong> can
              easily double or triple byte size while delivering almost zero
              visible improvement on standard displays.
            </p>
            <p className="text-muted-foreground">
              Start at{" "}
              <strong className="text-foreground">Balanced (60%)</strong> for
              general web photography and screenshots. If an image contains
              sharp typography, fine product stitching, or smooth sky gradients
              that show faint banding, step up to{" "}
              <strong className="text-foreground">High (80%)</strong>. For
              compact email attachments, chat shares, or small grid thumbnails,{" "}
              <strong className="text-foreground">Compact (40%)</strong> keeps
              payloads tiny while remaining clean at small display sizes.
            </p>
          </section>

          <section id="recompression-trap" className="space-y-3">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              5. Why Re-Compressing an Image Can Sometimes Make It Larger
            </h2>
            <p className="text-muted-foreground">
              If you take a JPEG that was previously exported at low quality and
              re-encode it at 85% or 95%, the encoder tries to faithfully
              preserve both the original image and the previous compression
              artifacts—producing a larger file than the input with worse
              quality.
            </p>
            <p className="text-muted-foreground">
              Image Compressor prevents this automatically with our{" "}
              <strong className="text-foreground">Smart Size Guard</strong>:
              whenever you keep the same format and re-encoding fails to save
              bytes, we automatically keep your original file untouched and
              label the card as{" "}
              <span className="font-mono text-xs font-semibold">Original</span>.
              In addition, browser canvas re-encoding strips redundant camera
              EXIF metadata (including GPS coordinates), boosting both speed and
              privacy—or use our dedicated{" "}
              <a
                href="/remove-exif-metadata"
                className="text-brand font-medium underline underline-offset-4"
              >
                Remove EXIF Metadata
              </a>{" "}
              tool at near-lossless 92% quality.
            </p>
          </section>

          <section id="pre-publish-checklist" className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
              6. Pre-Publish Image Optimization Checklist
            </h2>
            <div className="bg-card border-border rounded-2xl border p-5 shadow-xs">
              <ul className="space-y-3">
                {CHECKLIST_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      className="text-success mt-0.5 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-muted-foreground leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <AdSlot slot={import.meta.env.VITE_ADSENSE_SLOT_GUIDE_BOTTOM} />

        <div className="bg-card border-border mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold tracking-tight">
              Ready to optimize your images?
            </h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Compress JPG, PNG, and WebP files locally with instant preview and
              batch ZIP export.
            </p>
          </div>
          <a
            href="/#compressor"
            className="bg-brand text-brand-foreground hover:bg-brand/90 inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-xs transition-colors"
          >
            Open Image Compressor
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </article>
    </PageLayout>
  );
};

export default GuidePage;
