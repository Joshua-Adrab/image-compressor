import PageLayout from "@/components/page-layout";
import {
  ArrowRight,
  ChevronRight,
  Cpu,
  Globe,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Privacy by Architecture, Not Just Policy",
    description:
      "Most online compressors promise to delete your photos after an hour. We never upload your files in the first place—compression happens entirely inside your browser sandbox on your own device.",
  },
  {
    icon: Cpu,
    title: "Fast Browser-Native Codecs",
    description:
      "Built with modern web standards and local HTML5 Canvas encoders, Free Image Compressor processes images instantly on your own CPU with zero server queues or upload wait times.",
  },
  {
    icon: MonitorSmartphone,
    title: "Works Across Desktop, Tablet & Mobile",
    description:
      "Use the web application immediately in Chrome, Safari, Firefox, or Edge on Windows, macOS, Linux, iOS, and Android—and keep compressing even when offline after loading.",
  },
  {
    icon: Globe,
    title: "Built for Fast Websites & Core Web Vitals",
    description:
      "Designed for developers, e-commerce sellers, bloggers, and everyday users who need clean JPG, PNG, and next-gen WebP optimization without paywalls or watermarks.",
  },
] as const;

const AboutPage = () => {
  return (
    <PageLayout activePage="about">
      <article className="mx-auto max-w-3xl py-10">
        <nav
          aria-label="Breadcrumb"
          className="text-muted-foreground mb-5 flex items-center gap-1.5 text-xs"
        >
          <a href="/" className="hover:text-brand transition-colors">
            Home
          </a>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-foreground font-medium">About</span>
        </nav>

        <header className="space-y-3">
          <span className="bg-success/12 text-success border-success/30 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            100% Local-First Image Optimization
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            About Image Compressor
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            Free Image Compressor (freeimagecompressor.space) was built to solve
            a simple frustration: optimizing everyday photos shouldn&apos;t
            require uploading private files to unknown cloud servers, hitting
            arbitrary file caps, or paying recurring subscriptions.
          </p>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <section
              key={title}
              className="bg-card border-border rounded-2xl border p-5 shadow-xs"
            >
              <div className="bg-muted border-border text-brand inline-flex size-10 items-center justify-center rounded-xl border">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-3.5 text-base font-semibold tracking-tight">
                {title}
              </h2>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                {description}
              </p>
            </section>
          ))}
        </div>

        <section className="bg-card border-border mt-8 space-y-3 rounded-2xl border p-6 shadow-xs">
          <h2 className="text-xl font-bold tracking-tight">
            How Our Compression Engine Works
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            When you drop, browse, or paste images into Image Compressor, the
            application reads each file locally into memory using browser File
            APIs and re-encodes it on an off-screen HTML5 canvas at your chosen
            quality percentage and output format (Auto, WebP, or JPEG). If
            keeping the same format does not reduce file size, our Smart Size
            Guard automatically preserves the original file.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            For multi-image batches, files are packaged into a clean ZIP archive
            directly inside your browser memory, ready for instant one-click
            saving without ever transmitting a single image over the network.
          </p>
        </section>

        <section className="bg-card border-border mt-6 space-y-3 rounded-2xl border p-6 shadow-xs">
          <h2 className="text-xl font-bold tracking-tight">
            Open-Source Transparency &amp; Verification
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Anyone can audit our browser-side compression pipeline, strict
            Content Security Policy, and Tauri desktop/Android build code on{" "}
            <a
              href="https://github.com/Joshua-Adrab/image-compressor"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand font-medium underline underline-offset-4"
            >
              GitHub (MIT License)
            </a>
            . We publish open source code so privacy claims are verifiable
            rather than marketing promises.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Have a question, benchmark suggestion, or bug report? Reach out
            anytime via our{" "}
            <a
              href="/contact"
              className="text-brand font-medium underline underline-offset-4"
            >
              Contact page
            </a>
            .
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/#compressor"
              className="bg-brand text-brand-foreground hover:bg-brand/90 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold shadow-xs transition-colors"
            >
              Start Compressing
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="/guide"
              className="border-border bg-background text-foreground hover:border-brand/50 inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors"
            >
              Read Optimization Guide
            </a>
            <a
              href="https://github.com/Joshua-Adrab/image-compressor"
              target="_blank"
              rel="noopener noreferrer"
              className="border-border bg-background text-foreground hover:border-brand/50 inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium transition-colors"
            >
              GitHub Repository
            </a>
          </div>
        </section>
      </article>
    </PageLayout>
  );
};

export default AboutPage;
