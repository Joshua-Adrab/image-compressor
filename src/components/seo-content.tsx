import {
  CONVERTER_TOOL_SUMMARIES,
  FORMAT_TOOL_SUMMARIES,
  TARGET_SIZE_TOOL_SUMMARIES,
} from "@/data/format-summaries";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  FileArchive,
  Gauge,
  Globe,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  Store,
  UserCheck,
  WifiOff,
} from "lucide-react";

const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Select Quality & Output Format",
    description:
      "Pick a quick preset (Compact 40%, Balanced 60%, High 80%, or Max 95%) or fine-tune the slider. Keep Auto mode for smart PNG-to-WebP optimization, or convert directly to WebP or JPEG.",
  },
  {
    step: "02",
    title: "Drop, Browse, or Paste Images",
    description:
      "Drag and drop one or dozens of JPG, JPEG, PNG, or WebP files onto the upload zone, browse your device, or press Ctrl+V to paste screenshots straight from your clipboard.",
  },
  {
    step: "03",
    title: "Inspect Savings & Download",
    description:
      "Preview every compressed photo in full resolution, verify the exact KB/MB reduction, and save individual files or export your entire batch as a single ZIP archive.",
  },
] as const;

const KEY_FEATURES = [
  {
    icon: Lock,
    title: "100% Local Client-Side Privacy",
    description:
      "Every pixel is compressed directly inside your browser or desktop app using native canvas encoders. Your photos never touch external servers, cloud buckets, or third-party APIs.",
  },
  {
    icon: ShieldCheck,
    title: "Smart Size Guard Fallback",
    description:
      "Re-compressing an already optimized photo can sometimes increase file size. Our engine automatically compares byte counts and keeps your original file whenever compression does not save space.",
  },
  {
    icon: Sparkles,
    title: "Next-Gen WebP Conversion",
    description:
      "In Auto mode, PNG graphics are intelligently converted to lossy WebP while preserving full alpha transparency—often shrinking bulky screenshots and UI assets by 60% to 85%.",
  },
  {
    icon: FileArchive,
    title: "Unlimited Batch Processing & ZIP",
    description:
      "Compress dozens of product photos or gallery assets in one session with no file-count caps or daily paywalls. Append extra files anytime, remove single items, and download everything in one ZIP.",
  },
  {
    icon: Gauge,
    title: "Built for Core Web Vitals & SEO",
    description:
      "Heavy images are the #1 cause of slow Largest Contentful Paint (LCP). Shrinking hero banners and article photos improves Google PageSpeed scores, mobile UX, and organic search rankings.",
  },
  {
    icon: WifiOff,
    title: "Works Offline Across All Platforms",
    description:
      "Once loaded in your browser, Image Compressor runs entirely on your device so you can keep compressing photos even without an internet connection.",
  },
] as const;

const FORMAT_ROWS = [
  {
    format: "WebP",
    compression: "Lossy & Lossless",
    transparency: "Yes (Alpha)",
    typicalSavings: "50% – 85%",
    bestFor:
      "Modern websites, blog images, screenshots, transparent graphics, and Core Web Vitals optimization",
  },
  {
    format: "JPG / JPEG",
    compression: "Lossy",
    transparency: "No",
    typicalSavings: "40% – 75%",
    bestFor:
      "Photographs, portraits, travel galleries, email attachments, and legacy compatibility",
  },
  {
    format: "PNG",
    compression: "Lossless (Auto → WebP)",
    transparency: "Yes (Alpha)",
    typicalSavings: "55% – 85% via WebP",
    bestFor:
      "Logos, UI icons, diagrams, and transparent cutouts (auto-optimized into WebP for massive web savings)",
  },
  {
    format: "Auto Mode",
    compression: "Adaptive Smart Codec",
    transparency: "Preserved",
    typicalSavings: "45% – 80%",
    bestFor:
      "Mixed batches—keeps JPG/WebP efficient while converting heavy PNGs into crisp, lightweight WebP",
  },
] as const;

const QUALITY_GUIDE = [
  {
    preset: "Compact (40%)",
    useCase:
      "Thumbnails, email attachments, chat previews, and low-bandwidth mobile feeds",
    detail:
      "Prioritizes minimum file size. Ideal when loading speed matters more than pixel-level inspection.",
  },
  {
    preset: "Balanced (60%)",
    useCase:
      "Blog posts, landing pages, CMS uploads, and everyday web publishing",
    detail:
      "The sweet spot for most websites—typically cuts file size by 60–75% while keeping sharp visual clarity.",
  },
  {
    preset: "High (80%)",
    useCase:
      "E-commerce product catalogs, photography portfolios, and hero banners",
    detail:
      "Preserves fine textures, gradients, and crisp text edges while still removing substantial redundant data.",
  },
  {
    preset: "Max (95%)",
    useCase:
      "High-detail editorial visuals, client proofs, and near-lossless archives",
    detail:
      "Applies gentle compression with virtually imperceptible differences compared to the source image.",
  },
] as const;

const USE_CASES = [
  {
    icon: Globe,
    title: "Web Developers & SEO Teams",
    description:
      "Optimize hero banners, Open Graph thumbnails, and documentation screenshots before deploying to hit green Core Web Vitals (LCP under 2.5s) and reduce CDN bandwidth bills.",
  },
  {
    icon: Store,
    title: "E-Commerce Sellers",
    description:
      "Prepare crisp product galleries for Shopify, WooCommerce, Etsy, and Amazon so mobile shoppers load catalogs faster and convert at higher rates.",
  },
  {
    icon: Layers,
    title: "Bloggers & Content Creators",
    description:
      "Batch-compress article visuals, WordPress media libraries, newsletter graphics, and social media assets in seconds without leaving your browser.",
  },
  {
    icon: UserCheck,
    title: "Privacy-Conscious Professionals",
    description:
      "Shrink scans, invoices, ID documents, medical images, or confidential design mockups safely—knowing zero bytes ever leave your computer or phone.",
  },
] as const;

const FAQ_ITEMS = [
  {
    question: "Are my images uploaded to a server when I use Image Compressor?",
    answer:
      "No. Image Compressor runs 100% locally inside your browser or desktop app. Your images are read and compressed directly in device memory using browser-native encoding APIs, so no files are ever uploaded, stored, or shared with any remote server.",
  },
  {
    question: "Which image formats are supported?",
    answer:
      "You can upload JPG, JPEG, PNG, and WebP images. In Auto mode, JPEG and WebP files keep their native format while PNG files are converted to WebP for significantly smaller sizes with transparency preserved. You can also explicitly convert any batch to WebP or JPEG.",
  },
  {
    question: "Is there a file size limit or daily compression limit?",
    answer:
      "There are no artificial file-count restrictions, daily quotas, watermarks, or sign-up paywalls. Because compression runs on your own device hardware, practical batch capacity depends only on your browser and available memory.",
  },
  {
    question: "Why are PNG files converted to WebP in Auto mode?",
    answer:
      "Standard PNG is strictly lossless, meaning HTML5 canvas quality settings cannot shrink PNG bytes effectively and often inflate them. Converting PNG to lossy WebP preserves alpha transparency while typically reducing file size by 60% to 85%.",
  },
  {
    question: "What happens if compressing an image makes the file larger?",
    answer:
      "Image Compressor includes an automatic Smart Size Guard. When keeping the same format, if the re-encoded output is equal to or larger than your input file, the tool automatically falls back to your original file so you never download a bigger image.",
  },
  {
    question: "What is the best quality setting for websites and SEO?",
    answer:
      "For most websites, blogs, and landing pages, Balanced (60%) to High (80%) provides the best trade-off between sharp visual quality and fast Largest Contentful Paint (LCP). Use Compact (40%) for small thumbnails or email attachments.",
  },
  {
    question: "Can I compress multiple images at once and download a ZIP?",
    answer:
      "Yes. Select or drag multiple images at once—or paste images from your clipboard with Ctrl+V—and click Download ZIP to save the entire optimized batch in a single compressed_images.zip archive.",
  },
  {
    question: "Does Image Compressor work offline?",
    answer:
      "Yes. Once the web app is loaded in your browser, all compression logic runs locally on your device so you can keep optimizing images offline without an internet connection.",
  },
  {
    question: "Does compression remove EXIF metadata from photos?",
    answer:
      "Yes. Re-encoding an image through the browser canvas pipeline naturally strips unnecessary EXIF metadata such as camera serial numbers and GPS coordinates, which both shrinks file size and protects your privacy when sharing photos online.",
  },
  {
    question: "Is Image Compressor completely free to use?",
    answer:
      "Yes. Image Compressor is 100% free to use with no account registration, no watermarks, and no daily compression limits. All processing runs directly on your device.",
  },
] as const;

const SeoContent = () => {
  return (
    <div className="mt-14 space-y-14">
      <section id="format-tools" aria-labelledby="format-tools-heading">
        <div className="mb-5 text-center">
          <span className="bg-brand/12 text-brand border-brand/25 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            Specialized Tools
          </span>
          <h2
            id="format-tools-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Dedicated Compressors &amp; Converters by Format
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-2xl text-sm sm:text-base">
            Jump straight into a pre-configured local optimizer tailored for
            your exact image format.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FORMAT_TOOL_SUMMARIES.map((tool) => (
            <a
              key={tool.key}
              href={tool.href}
              className="bg-card border-border hover:border-brand/50 group flex flex-col justify-between rounded-2xl border p-4 shadow-xs transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold tracking-tight">
                    {tool.shortName}
                  </h3>
                  <ArrowRight
                    className="text-muted-foreground group-hover:text-brand size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-muted-foreground mt-1.5 line-clamp-2 text-xs leading-relaxed">
                  {tool.subtitle}
                </p>
              </div>
              <span className="bg-muted text-foreground/85 border-border mt-3 inline-flex w-fit rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold">
                {tool.badgeText}
              </span>
            </a>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <div className="bg-card border-border rounded-2xl border p-5 shadow-xs">
            <h3 className="text-sm font-bold tracking-tight">
              Compress Image to Exact File Size (KB / MB)
            </h3>
            <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
              Pre-configured local binary-search presets for passport portals,
              exam forms, job applications, and Core Web Vitals budgets.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {TARGET_SIZE_TOOL_SUMMARIES.map((tool) => (
                <a
                  key={tool.key}
                  href={tool.href}
                  className="bg-muted/70 border-border text-foreground hover:border-brand/50 hover:text-brand inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                >
                  <span>{tool.shortName}</span>
                  <ArrowRight className="size-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-card border-border rounded-2xl border p-5 shadow-xs">
            <h3 className="text-sm font-bold tracking-tight">
              Format Converters &amp; Privacy Utilities
            </h3>
            <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
              Convert between JPG, PNG, and WebP, strip hidden GPS EXIF tags, or
              batch-optimize large folders locally with zero uploads.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {CONVERTER_TOOL_SUMMARIES.map((tool) => (
                <a
                  key={tool.key}
                  href={tool.href}
                  className="bg-muted/70 border-border text-foreground hover:border-brand/50 hover:text-brand inline-flex items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                >
                  <span>{tool.shortName}</span>
                  <ArrowRight className="size-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" aria-labelledby="how-it-works-heading">
        <div className="mb-6 text-center">
          <span className="bg-brand/12 text-brand border-brand/25 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            Simple Workflow
          </span>
          <h2
            id="how-it-works-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            How to Compress Images Online in 3 Steps
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-2xl text-sm sm:text-base">
            Reduce photo file sizes in seconds without installing heavy software
            or uploading private files to remote servers.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-card border-border rounded-2xl border p-5 shadow-xs"
            >
              <span className="bg-brand/12 text-brand border-brand/25 inline-flex rounded-lg border px-2.5 py-1 font-mono text-xs font-bold">
                Step {item.step}
              </span>
              <h3 className="mt-3 text-base font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="features" aria-labelledby="features-heading">
        <div className="mb-6 text-center">
          <span className="bg-success/12 text-success border-success/25 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            Local-First Architecture
          </span>
          <h2
            id="features-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Why Compress Images Locally in Your Browser?
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-2xl text-sm sm:text-base">
            Traditional online compressors upload your files to third-party
            cloud servers, throttle batch sizes, and queue your downloads.
            Client-side compression eliminates every one of those bottlenecks.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {KEY_FEATURES.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="bg-card border-border rounded-2xl border p-5 shadow-xs"
            >
              <div className="bg-muted border-border text-brand inline-flex size-10 items-center justify-center rounded-xl border">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-3.5 text-base font-semibold tracking-tight">
                {title}
              </h3>
              <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="format-comparison"
        aria-labelledby="format-comparison-heading"
        className="space-y-6"
      >
        <div className="text-center">
          <span className="bg-brand/12 text-brand border-brand/25 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            Format &amp; Quality Reference
          </span>
          <h2
            id="format-comparison-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            JPG vs. PNG vs. WebP — Choosing the Best Format
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-2xl text-sm sm:text-base">
            Picking the right image format and quality preset makes the biggest
            difference in page load speed and visual sharpness.
          </p>
        </div>

        <div className="bg-card border-border overflow-hidden rounded-2xl border shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison of WebP, JPG, PNG, and Auto image compression modes
              </caption>
              <thead>
                <tr className="bg-muted/80 border-border border-b">
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Format
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Compression
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Transparency
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Typical Savings
                  </th>
                  <th scope="col" className="px-4 py-3 font-semibold">
                    Best Use Case
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border divide-y">
                {FORMAT_ROWS.map((row) => (
                  <tr key={row.format} className="hover:bg-muted/35">
                    <td className="px-4 py-3 font-mono font-semibold whitespace-nowrap">
                      {row.format}
                    </td>
                    <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                      {row.compression}
                    </td>
                    <td className="text-muted-foreground px-4 py-3 whitespace-nowrap">
                      {row.transparency}
                    </td>
                    <td className="text-success px-4 py-3 font-mono font-semibold whitespace-nowrap">
                      {row.typicalSavings}
                    </td>
                    <td className="text-muted-foreground px-4 py-3">
                      {row.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {QUALITY_GUIDE.map((item) => (
            <div
              key={item.preset}
              className="bg-card border-border rounded-2xl border p-4 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-sm font-bold">{item.preset}</h3>
                <span className="bg-muted text-foreground/80 border-border rounded-full border px-2 py-0.5 text-[11px] font-medium">
                  Preset Guide
                </span>
              </div>
              <p className="mt-1.5 text-xs font-semibold">{item.useCase}</p>
              <p className="text-muted-foreground mt-1 text-xs leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <figure className="bg-card border-border overflow-hidden rounded-2xl border p-2 shadow-xs">
          <img
            src="/images/compression-benchmark.png"
            alt="Local browser image compression benchmarks comparing Retina PNG screenshots, camera JPG photos, and 50 KB portal targets"
            width={1200}
            height={600}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-xl"
          />
          <figcaption className="text-muted-foreground px-2 pt-2 pb-1 text-center text-xs">
            Real-world local encoding savings across PNG-to-WebP, camera JPEG,
            and Target 50 KB portal compression modes.
          </figcaption>
        </figure>
      </section>

      <section id="use-cases" aria-labelledby="use-cases-heading">
        <div className="mb-6 text-center">
          <h2
            id="use-cases-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Designed for Websites, E-Commerce &amp; Everyday Privacy
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-2xl text-sm sm:text-base">
            From shaving seconds off mobile landing pages to shrinking sensitive
            scans offline, Image Compressor adapts to your workflow.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {USE_CASES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-card border-border flex items-start gap-3.5 rounded-2xl border p-5 shadow-xs"
            >
              <div className="bg-brand/12 text-brand border-brand/25 flex size-10 shrink-0 items-center justify-center rounded-xl border">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold tracking-tight">
                  {title}
                </h3>
                <p className="text-muted-foreground mt-1 text-sm leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="guide-cta-heading"
        className="bg-card border-border flex flex-col items-start justify-between gap-4 rounded-2xl border p-6 shadow-sm sm:flex-row sm:items-center"
      >
        <div className="flex items-start gap-3.5">
          <div className="bg-brand text-brand-foreground flex size-11 shrink-0 items-center justify-center rounded-xl shadow-xs">
            <BookOpen className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="guide-cta-heading"
              className="text-lg font-bold tracking-tight"
            >
              Want to Master Web Image Optimization?
            </h2>
            <p className="text-muted-foreground mt-1 max-w-xl text-sm">
              Read our in-depth technical guide covering lossy vs. lossless
              codecs, Core Web Vitals LCP targets, and a pre-publish checklist
              for faster sites.
            </p>
          </div>
        </div>
        <a
          href="/guide"
          className="bg-brand text-brand-foreground hover:bg-brand/90 inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-xs transition-colors"
        >
          Read the Guide
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
      </section>

      <section id="faq" aria-labelledby="faq-heading">
        <div className="mb-6 text-center">
          <span className="bg-muted text-foreground/85 border-border inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            FAQ
          </span>
          <h2
            id="faq-heading"
            className="mt-2.5 text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground mx-auto mt-2 max-w-2xl text-sm sm:text-base">
            Everything you need to know about local image compression, formats,
            privacy, and offline usage.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="group bg-card border-border rounded-2xl border shadow-2xs"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold sm:text-base [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="text-muted-foreground size-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-border text-muted-foreground border-t px-5 py-4 text-sm leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SeoContent;
