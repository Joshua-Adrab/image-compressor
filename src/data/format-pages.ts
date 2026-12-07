import type { ToolPageKey } from "@/data/format-summaries";
import type { OutputFormat } from "@/types/image-compressor";

export type { ToolPageKey as FormatPageKey };

export interface BenchmarkRow {
  scenario: string;
  originalSize: string;
  optimizedSize: string;
  reduction: string;
}

export interface FormatPageConfig {
  key: ToolPageKey;
  href: string;
  shortName: string;
  breadcrumb: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  initialQuality: number;
  initialFormat: OutputFormat;
  initialTargetSizeKB?: number | null;
  overviewHeading: string;
  overviewParagraphs: string[];
  benchmarkHeading: string;
  benchmarks: BenchmarkRow[];
  tipsHeading: string;
  tips: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
  relatedKeys: ToolPageKey[];
}

export const FORMAT_PAGES: Record<ToolPageKey, FormatPageConfig> = {
  "compress-jpg": {
    key: "compress-jpg",
    href: "/compress-jpg",
    shortName: "Compress JPG",
    breadcrumb: "Compress JPG",
    titleLead: "Compress JPG & JPEG",
    titleAccent: "locally in seconds",
    subtitle:
      "Shrink camera photos, portraits, and product JPEGs by up to 75% right in your browser with zero server uploads and automatic EXIF metadata removal.",
    initialQuality: 70,
    initialFormat: "jpeg",
    overviewHeading: "How Local JPG & JPEG Compression Works",
    overviewParagraphs: [
      "JPEG is the world's most widely used photographic format, balancing rich continuous color tones with compact file sizes. Digital cameras and smartphones routinely save JPEGs at 92–98% quality alongside bulky EXIF metadata—producing 3 MB to 8 MB files that slow down websites, email attachments, and upload portals.",
      "This tool re-encodes your JPG files directly on your device at your chosen quality level (defaulting to 70% for sharp photographic detail) while automatically stripping hidden GPS and camera metadata. If a photo is already heavily optimized, our Smart Size Guard keeps your original file intact so output size never increases.",
      "Need to hit a strict government, job portal, or email byte limit? Turn on Target Size mode directly in the toolbar (20 KB, 50 KB, 100 KB, 200 KB, 500 KB, or 1 MB) and our local binary-search engine automatically finds the highest visual quality that fits beneath your exact KB ceiling.",
    ],
    benchmarkHeading: "Real-World JPG Compression Benchmarks (70% Quality)",
    benchmarks: [
      {
        scenario: "Smartphone portrait (4032×3024)",
        originalSize: "3.85 MB",
        optimizedSize: "740 KB",
        reduction: "-80.8%",
      },
      {
        scenario: "E-commerce product photo (2000×2000)",
        originalSize: "1.92 MB",
        optimizedSize: "345 KB",
        reduction: "-82.0%",
      },
      {
        scenario: "Blog hero landscape (1920×1080)",
        originalSize: "1.35 MB",
        optimizedSize: "218 KB",
        reduction: "-83.9%",
      },
    ],
    tipsHeading: "Best Practices for Compressing JPG Photos",
    tips: [
      {
        title: "Use 60–75% for Web & Blogs",
        detail:
          "Between 60% and 75% quality, JPEG chroma subsampling discards imperceptible color noise and cuts photo size by 55–75% with crisp visual fidelity.",
      },
      {
        title: "Use 80% for E-Commerce & Portraits",
        detail:
          "Higher-detail shots like fabric textures, jewelry, and skin tones stay sharp at 80% while still saving roughly half the original camera file weight.",
      },
      {
        title: "Switch to WebP for Maximum Web Speed",
        detail:
          "If your destination supports modern browsers (97%+ global coverage), click WebP in Output Format to squeeze an extra 25–35% savings beyond standard JPEG.",
      },
      {
        title: "Batch Export Product Shoots",
        detail:
          "Drop an entire folder of product JPEGs at once, review every before-and-after byte savings bar, and export all optimized photos in a single ZIP.",
      },
    ],
    faqs: [
      {
        question: "How much can I reduce a JPG file size without visible blur?",
        answer:
          "Most original camera or phone JPEGs can be reduced by 50% to 75% at 60–75% quality with virtually no noticeable loss at standard viewing sizes.",
      },
      {
        question: "Does compressing a JPG remove GPS location metadata?",
        answer:
          "Yes. Re-encoding a JPG through the local browser canvas strips EXIF tags such as GPS coordinates and camera serial numbers, protecting your privacy before sharing online.",
      },
      {
        question: "Can I convert PNG or WebP images into compressed JPG here?",
        answer:
          "Yes. Because Output Format defaults to JPEG on this page, dropping a PNG or WebP will output a universally compatible compressed .jpg file.",
      },
      {
        question: "What if my JPG is already compressed?",
        answer:
          "If re-encoding an already compressed JPG fails to reduce bytes, Smart Size Guard automatically delivers your original file untouched instead of inflating it.",
      },
    ],
    relatedKeys: [
      "jpg-to-webp",
      "compress-image-to-100kb",
      "compress-image-to-50kb",
      "remove-exif-metadata",
    ],
  },
  "compress-png": {
    key: "compress-png",
    href: "/compress-png",
    shortName: "Compress PNG",
    breadcrumb: "Compress PNG",
    titleLead: "Compress PNG images",
    titleAccent: "with transparency preserved",
    subtitle:
      "Shrink massive Retina screenshots, UI graphics, and transparent PNGs by 60–85% locally in your browser without uploading private files.",
    initialQuality: 70,
    initialFormat: "auto",
    overviewHeading: "Why PNG Files Get So Large — and How We Shrink Them",
    overviewParagraphs: [
      "PNG uses strictly lossless DEFLATE compression, which makes desktop Retina screenshots, Figma exports, and transparent product cutouts swell to several megabytes. Standard browser canvas encoders ignore quality sliders for lossless PNG output, which is why basic online tools barely shrink PNG files.",
      "In Auto mode on this page, PNG files are intelligently encoded into modern lossy WebP while keeping full alpha-channel transparency crisp—regularly reducing 2 MB PNG screenshots down to 250–400 KB in milliseconds right on your device.",
      "Because all compression runs strictly in your local browser memory, confidential product dashboards, invoices, Figma mockups, and client logos never leave your computer.",
    ],
    benchmarkHeading: "Typical PNG Optimization Benchmarks (Auto → WebP 70%)",
    benchmarks: [
      {
        scenario: "macOS Retina UI screenshot (2560×1440)",
        originalSize: "2.42 MB",
        optimizedSize: "268 KB",
        reduction: "-88.9%",
      },
      {
        scenario: "Transparent product cutout (1500×1500)",
        originalSize: "1.65 MB",
        optimizedSize: "194 KB",
        reduction: "-88.2%",
      },
      {
        scenario: "App landing diagram with sharp text",
        originalSize: "980 KB",
        optimizedSize: "142 KB",
        reduction: "-85.5%",
      },
    ],
    tipsHeading: "PNG Optimization Tips for Sharp Graphics",
    tips: [
      {
        title: "Keep Alpha Transparency Intact",
        detail:
          "Auto and WebP modes preserve smooth anti-aliased transparent edges for logos, icons, and product cutouts without ugly white halos.",
      },
      {
        title: "Use 70–80% for Crisp UI Screenshots",
        detail:
          "Screenshots containing sharp typography and thin borders stay razor-clean at 70–80% quality while dropping 65–80% in file size.",
      },
      {
        title: "Check Transparency on the Checkerboard",
        detail:
          "Every preview card renders over a subtle transparency grid and opens in a full-resolution lightbox so you can verify edges before downloading.",
      },
      {
        title: "Need Strict Legacy Compatibility?",
        detail:
          "If an older portal requires non-transparent .jpg files, switch Output Format to JPEG with one click to re-encode your entire batch instantly.",
      },
    ],
    faqs: [
      {
        question: "Will my transparent PNG background stay transparent?",
        answer:
          "Yes. Both Auto mode and WebP output preserve full 8-bit alpha transparency so logos, stickers, and cutouts keep clean transparent edges.",
      },
      {
        question: "Why does Auto mode save compressed PNGs as .webp?",
        answer:
          "Converting lossless PNG to lossy WebP delivers 60–85% size savings with transparency support and works natively across Chrome, Safari, Firefox, Edge, iOS, and Android.",
      },
      {
        question: "Are my confidential screenshots uploaded anywhere?",
        answer:
          "Never. Everything runs 100% locally in your browser or desktop app—making it safe for dashboards, invoices, design mockups, and internal documentation.",
      },
      {
        question: "Can I paste screenshots straight from my clipboard?",
        answer:
          "Yes. Take a screenshot and press Ctrl+V (or Cmd+V on macOS) anywhere on the page to compress it immediately.",
      },
    ],
    relatedKeys: [
      "png-to-webp",
      "png-to-jpg",
      "compress-image-to-200kb",
      "bulk-image-compressor",
    ],
  },
  "png-to-webp": {
    key: "png-to-webp",
    href: "/png-to-webp",
    shortName: "PNG to WebP",
    breadcrumb: "PNG to WebP",
    titleLead: "Convert PNG & JPG to WebP",
    titleAccent: "locally for faster sites",
    subtitle:
      "Convert batches of PNG and JPEG images into lightweight WebP files right on your device—ideal for WordPress, Shopify, Next.js, and Google Core Web Vitals.",
    initialQuality: 75,
    initialFormat: "webp",
    overviewHeading: "Why Modern Websites Standardize on WebP",
    overviewParagraphs: [
      "Developed by Google specifically for the web, WebP combines superior predictive coding with full alpha transparency. Compared to legacy formats, WebP images average 25–35% smaller than comparable JPEGs and up to 80% smaller than uncompressed PNGs.",
      "With over 97% global browser support across desktop and mobile devices, converting hero banners, blog graphics, and store photos to WebP is one of the fastest ways to pass Google PageSpeed Insights 'Serve images in next-gen formats' audits and accelerate Largest Contentful Paint (LCP).",
      "On this page, Output Format is pre-locked to WebP at 75% quality—so you can drop mixed folders of PNG screenshots and JPEG photos together and export an optimized .webp ZIP in seconds without server queues.",
    ],
    benchmarkHeading: "PNG to WebP Conversion Benchmarks (75% Quality)",
    benchmarks: [
      {
        scenario: "SaaS hero graphic with transparency",
        originalSize: "1.85 MB PNG",
        optimizedSize: "212 KB WebP",
        reduction: "-88.5%",
      },
      {
        scenario: "Documentation screenshot (1920×1080)",
        originalSize: "1.24 MB PNG",
        optimizedSize: "156 KB WebP",
        reduction: "-87.4%",
      },
      {
        scenario: "Transparent logo & badge pack (10 files)",
        originalSize: "4.10 MB PNG",
        optimizedSize: "520 KB WebP",
        reduction: "-87.3%",
      },
    ],
    tipsHeading: "Converting Images to WebP for Maximum SEO Impact",
    tips: [
      {
        title: "Target 75% Quality for Hero & Product Images",
        detail:
          "75% WebP hits an ideal visual balance—passing Core Web Vitals targets while keeping textures and text crisp on Retina and 4K screens.",
      },
      {
        title: "Convert Mixed PNG + JPG Batches Together",
        detail:
          "Output Format is locked to WebP here, so you can drop both JPEGs and PNGs in one batch and export a uniform WebP ZIP archive.",
      },
      {
        title: "Automatic Duplicate Filename Protection",
        detail:
          "If your folder contains both banner.png and banner.jpg, our exporter automatically names them cleanly so neither file overwrites the other in the ZIP.",
      },
      {
        title: "Zero Server Queues or File Limits",
        detail:
          "Because conversion runs directly on your CPU/GPU inside the browser, you can convert dozens of files offline without waiting on upload bars.",
      },
    ],
    faqs: [
      {
        question: "Does WebP support transparent backgrounds from PNG files?",
        answer:
          "Yes. WebP natively supports full alpha-channel transparency, so PNG logos, UI assets, and cutouts remain transparent after conversion.",
      },
      {
        question: "Do all major browsers support WebP images now?",
        answer:
          "Yes. Chrome, Safari (macOS & iOS), Firefox, Edge, Samsung Internet, and Opera all support WebP natively, covering more than 97% of global web users.",
      },
      {
        question: "Does converting PNG and JPG to WebP help Google rankings?",
        answer:
          "Smaller WebP files directly improve Largest Contentful Paint (LCP) and mobile load speeds—key components of Google's Core Web Vitals page experience signals.",
      },
      {
        question: "Can I convert multiple PNG files to WebP at once?",
        answer:
          "Yes. Drag and drop or select multiple files, adjust quality once, and click Download ZIP to save every converted .webp image together.",
      },
    ],
    relatedKeys: [
      "jpg-to-webp",
      "compress-png",
      "compress-webp",
      "webp-to-png",
    ],
  },
  "compress-webp": {
    key: "compress-webp",
    href: "/compress-webp",
    shortName: "Compress WebP",
    breadcrumb: "Compress WebP",
    titleLead: "Compress WebP images",
    titleAccent: "even smaller locally",
    subtitle:
      "Re-optimize oversized or lossless WebP exports to leaner web-ready sizes directly in your browser with Smart Size Guard protection.",
    initialQuality: 60,
    initialFormat: "webp",
    overviewHeading: "When Should You Compress Existing WebP Files?",
    overviewParagraphs: [
      "Not all WebP files are automatically small. Many design tools, AI image generators, and screenshot utilities export lossless or 95–100% quality WebP files that weigh 1 MB to 4 MB each—far heavier than necessary for fast mobile web pages.",
      "This compressor re-encodes oversized WebP files locally at your target quality (starting at Balanced 60%) while preserving transparency. If an uploaded WebP is already compact and re-encoding would not save bytes, Smart Size Guard automatically returns your original file unchanged.",
      "You can also use Target Size mode (e.g. 100 KB or 200 KB) to guarantee every WebP hero asset stays beneath your site's strict Core Web Vitals performance budget.",
    ],
    benchmarkHeading: "WebP Re-Optimization Benchmarks (Balanced 60%)",
    benchmarks: [
      {
        scenario: "Lossless Figma WebP export (2400×1600)",
        originalSize: "1.95 MB",
        optimizedSize: "248 KB",
        reduction: "-87.3%",
      },
      {
        scenario: "AI-generated 100% WebP illustration",
        originalSize: "1.48 MB",
        optimizedSize: "198 KB",
        reduction: "-86.6%",
      },
      {
        scenario: "Already optimized 60% WebP card",
        originalSize: "84 KB",
        optimizedSize: "84 KB (Original kept)",
        reduction: "0% (Protected)",
      },
    ],
    tipsHeading: "Tips for Re-Optimizing WebP Assets",
    tips: [
      {
        title: "Start at Balanced (60%) for Web Feeds",
        detail:
          "Lossless or high-bitrate WebP exports typically shrink another 45–70% at 60% quality while staying sharp for articles, cards, and social previews.",
      },
      {
        title: "Rely on Smart Size Guard",
        detail:
          "Every WebP is checked byte-for-byte after encoding. Already-lean WebP files automatically keep their original bytes and display an 'Original' badge.",
      },
      {
        title: "Convert WebP to JPEG or PNG When Needed",
        detail:
          "Need to upload a WebP image to an older app or portal that rejects .webp? Toggle Output Format to JPEG or PNG for instant local conversion.",
      },
      {
        title: "Inspect Before Downloading",
        detail:
          "Click any card thumbnail to zoom in at full resolution and fine-tune the quality slider live until the file size and clarity match your needs.",
      },
    ],
    faqs: [
      {
        question: "Can compressing a WebP file accidentally make it bigger?",
        answer:
          "No. Our Smart Size Guard compares compressed byte size against the source WebP and automatically falls back to your original file whenever compression does not save space.",
      },
      {
        question: "Will transparent WebP images keep their transparency?",
        answer:
          "Yes. Re-compressing WebP in WebP or Auto mode retains full alpha transparency cleanly.",
      },
      {
        question: "Can I convert WebP files to JPG or PNG on this page?",
        answer:
          "Yes. Simply switch the Output Format toggle from WebP to JPEG or PNG and all loaded images will re-encode locally.",
      },
      {
        question: "Is WebP compression completely private and offline?",
        answer:
          "Yes. Every file stays on your device from start to finish with zero server uploads, zero watermarks, and full offline functionality.",
      },
    ],
    relatedKeys: [
      "webp-to-jpg",
      "webp-to-png",
      "jpg-to-webp",
      "compress-image-to-200kb",
    ],
  },
  "compress-image-to-20kb": {
    key: "compress-image-to-20kb",
    href: "/compress-image-to-20kb",
    shortName: "Compress to 20 KB",
    breadcrumb: "Compress Image to 20 KB",
    titleLead: "Compress Image to 20 KB",
    titleAccent: "privately on your device",
    subtitle:
      "Shrink passport signatures, ID thumbnails, and strict exam portal photos under 20 KB directly in your browser—100% local with zero server uploads.",
    initialQuality: 55,
    initialFormat: "jpeg",
    initialTargetSizeKB: 20,
    overviewHeading: "How Our Automatic 20 KB Target Compression Works",
    overviewParagraphs: [
      "Many government examination forms, university admission portals, bank KYC systems, and signature upload fields enforce an exact 20 KB maximum file size. Guessing slider percentages manually wastes time and frequently produces files that are either 23 KB (rejected) or overly blurry.",
      "This page pre-activates Target Size mode at 20 KB with JPEG output. Our local binary-search encoder tests multiple quality steps right inside your browser—and if full pixel dimensions still exceed 20 KB, it smoothly scales dimensions down until your image lands cleanly at or under 20 KB while maximizing sharpness.",
      "Because signatures, exam admit-card photos, and personal ID scans contain sensitive identity data, 100% client-side execution ensures zero bytes ever touch an external server.",
    ],
    benchmarkHeading: "20 KB Target Mode Results by Input Type",
    benchmarks: [
      {
        scenario: "Handwritten signature scan (1200×400)",
        originalSize: "340 KB",
        optimizedSize: "17.8 KB",
        reduction: "-94.8%",
      },
      {
        scenario: "Passport headshot photo (1000×1200)",
        originalSize: "620 KB",
        optimizedSize: "19.1 KB",
        reduction: "-96.9%",
      },
      {
        scenario: "Small profile avatar (800×800)",
        originalSize: "410 KB",
        optimizedSize: "18.4 KB",
        reduction: "-95.5%",
      },
    ],
    tipsHeading: "Tips for Crisp 20 KB Photos & Signatures",
    tips: [
      {
        title: "Crop Tightly Before Compressing",
        detail:
          "Removing empty margins around a signature or face lets the 20 KB byte budget focus entirely on legible strokes and facial features.",
      },
      {
        title: "Use High-Contrast Backgrounds",
        detail:
          "Plain white or light solid backgrounds compress dramatically better under 20 KB than busy textured surfaces.",
      },
      {
        title: "Keep JPEG Output for Exam & Government Portals",
        detail:
          "Most government and university upload validators specifically require .jpg or .jpeg—which is selected by default on this page.",
      },
      {
        title: "Verify Legibility in the Lightbox",
        detail:
          "Click the compressed card thumbnail to inspect text and signature clarity before submitting your form.",
      },
    ],
    faqs: [
      {
        question: "Will my compressed image be guaranteed under 20 KB?",
        answer:
          "Our binary-search engine targets 20 KB (20,480 bytes) by automatically tuning JPEG quality first and gently scaling pixel dimensions if needed until the file fits under 20 KB.",
      },
      {
        question: "Is it safe to compress signatures and ID photos here?",
        answer:
          "Yes. All processing happens strictly inside your browser's local memory—your signature or ID photo is never uploaded, logged, or stored on any server.",
      },
      {
        question: "Can I adjust the limit to 15 KB or 30 KB instead?",
        answer:
          "Yes. Use the Custom KB input box right next to the Target Size presets to enter any exact KB target from 5 KB up to 10,240 KB.",
      },
      {
        question: "Does this remove camera GPS data from my photo?",
        answer:
          "Yes. Re-encoding locally strips hidden EXIF metadata including GPS location and device identifiers automatically.",
      },
    ],
    relatedKeys: [
      "compress-image-to-50kb",
      "compress-image-to-100kb",
      "compress-jpg",
      "remove-exif-metadata",
    ],
  },
  "compress-image-to-50kb": {
    key: "compress-image-to-50kb",
    href: "/compress-image-to-50kb",
    shortName: "Compress to 50 KB",
    breadcrumb: "Compress Image to 50 KB",
    titleLead: "Compress Image to 50 KB",
    titleAccent: "locally with zero uploads",
    subtitle:
      "Optimize passport photos, visa headshots, and application portal uploads under 50 KB directly in your browser—100% private on-device processing.",
    initialQuality: 60,
    initialFormat: "jpeg",
    initialTargetSizeKB: 50,
    overviewHeading: "Compress Passport, Visa & Portal Photos Under 50 KB Safely",
    overviewParagraphs: [
      "50 KB is the most common file-size cap on passport renewals, civil service exams, university admissions, scholarship portals, and HR onboarding forms worldwide. Most smartphone photos start at 2 MB to 5 MB—40× to 100× larger than the allowed upload ceiling.",
      "This dedicated tool pre-configures Target Size mode to 50 KB with universal JPEG output. When you drop or select your image, our browser-native binary search converges on the sharpest quality and dimensions that stay strictly at or below 50 KB—in under a second.",
      "Unlike cloud compressors that transmit your passport photo or identity document to remote servers, Image Compressor runs completely offline inside your browser sandbox so personal documents stay exclusively on your device.",
    ],
    benchmarkHeading: "50 KB Target Mode Results on Real Photos",
    benchmarks: [
      {
        scenario: "Smartphone passport photo (1600×2000)",
        originalSize: "1.18 MB",
        optimizedSize: "47.2 KB",
        reduction: "-96.0%",
      },
      {
        scenario: "Scanned ID card front (2000×1300)",
        originalSize: "1.54 MB",
        optimizedSize: "48.6 KB",
        reduction: "-96.8%",
      },
      {
        scenario: "PNG headshot screenshot (900×1100)",
        originalSize: "890 KB",
        optimizedSize: "46.1 KB",
        reduction: "-94.8%",
      },
    ],
    tipsHeading: "How to Keep 50 KB Headshots & Scans Sharp",
    tips: [
      {
        title: "Use Even Lighting & Plain Backgrounds",
        detail:
          "Clean neutral backgrounds require far fewer JPEG bits, leaving more data for crisp eyes, skin tone, and ID text under 50 KB.",
      },
      {
        title: "Automatic EXIF Metadata Stripping",
        detail:
          "Stripping hidden camera EXIF thumbnails alone often saves 15–30 KB—giving you noticeably higher image quality within a 50 KB budget.",
      },
      {
        title: "Check Exact Bytes Before Submitting",
        detail:
          "Each result card displays the exact output size (e.g. 47.2 KB) so you know your file meets the portal limit before uploading.",
      },
      {
        title: "Batch Multiple Application Documents",
        detail:
          "Need to shrink your headshot, signature, and certificate together? Drop all files at once and download individually or as a single ZIP.",
      },
    ],
    faqs: [
      {
        question: "Why do online forms reject photos larger than 50 KB?",
        answer:
          "Government, exam, and enterprise portals cap image uploads at 50 KB to handle millions of applications reliably and keep database storage compact.",
      },
      {
        question: "Are my passport photos uploaded to any cloud server?",
        answer:
          "No. Everything executes 100% locally in your browser memory with zero network uploads, making it ideal for passports, visas, and government IDs.",
      },
      {
        question: "Will PNG photos convert to JPG automatically here?",
        answer:
          "Yes. Output Format defaults to JPEG on this page so any dropped PNG or WebP becomes a universally accepted .jpg under 50 KB.",
      },
      {
        question: "What if I need 40 KB or 45 KB for a safety margin?",
        answer:
          "Simply type 45 into the Custom KB field in the toolbar and your loaded photo will re-compress instantly to ≤ 45 KB.",
      },
    ],
    relatedKeys: [
      "compress-image-to-20kb",
      "compress-image-to-100kb",
      "compress-jpg",
      "remove-exif-metadata",
    ],
  },
  "compress-image-to-100kb": {
    key: "compress-image-to-100kb",
    href: "/compress-image-to-100kb",
    shortName: "Compress to 100 KB",
    breadcrumb: "Compress Image to 100 KB",
    titleLead: "Compress Image to 100 KB",
    titleAccent: "with sharp visual clarity",
    subtitle:
      "Reduce JPG, PNG, and WebP images under 100 KB locally in your browser—ideal for web cards, job applications, visa forms, and fast SEO blogs.",
    initialQuality: 65,
    initialFormat: "jpeg",
    initialTargetSizeKB: 100,
    overviewHeading: "Why 100 KB Is the Sweet Spot for Web & Portal Uploads",
    overviewParagraphs: [
      "Staying under 100 KB hits a widely recommended benchmark for both online application portals and fast-loading web pages. On 4G mobile networks, a 100 KB image downloads in roughly 40–80 milliseconds, protecting Google Core Web Vitals and keeping blog articles snappy.",
      "With Target Size pre-set to 100 KB, our browser engine automatically balances compression quality and dimensions so photos stay clean and readable without exceeding 100 KB—with zero file-count caps or server upload delays.",
      "Want even sharper detail under 100 KB for a modern website? Click WebP in Output Format—WebP packs 25–35% more perceptual detail into the exact same 100 KB byte budget than legacy JPEG.",
    ],
    benchmarkHeading: "100 KB Target Mode Benchmarks",
    benchmarks: [
      {
        scenario: "Blog featured image (1600×900 JPG)",
        originalSize: "1.45 MB",
        optimizedSize: "94.3 KB",
        reduction: "-93.5%",
      },
      {
        scenario: "Document / certificate scan (2000×2600)",
        originalSize: "2.10 MB",
        optimizedSize: "96.8 KB",
        reduction: "-95.4%",
      },
      {
        scenario: "Product thumbnail PNG → WebP",
        originalSize: "1.12 MB",
        optimizedSize: "88.5 KB",
        reduction: "-92.1%",
      },
    ],
    tipsHeading: "Getting Maximum Sharpness Under 100 KB",
    tips: [
      {
        title: "Use WebP for Websites, JPEG for Forms",
        detail:
          "Switch Output Format to WebP for WordPress, Shopify, or blogs to keep extra detail under 100 KB; keep JPEG for HR and government forms.",
      },
      {
        title: "Keep Text Scans High-Contrast",
        detail:
          "Well-lit, straight document photos remain crisp and readable at 100 KB even when shrunk from multi-megabyte phone captures.",
      },
      {
        title: "Batch Entire Article Image Folders",
        detail:
          "Drop every graphic in your blog post at once to enforce a strict ≤ 100 KB budget across the entire page, then export one ZIP.",
      },
      {
        title: "Compare Live in Full Resolution",
        detail:
          "Click any preview thumbnail to inspect fine text or edges before downloading.",
      },
    ],
    faqs: [
      {
        question: "How does compressing an image to 100 KB work locally?",
        answer:
          "Your browser decodes the image into local memory, runs a rapid binary search over encoder quality (and scales down only if needed), and stops as soon as the sharpest version ≤ 100 KB is found.",
      },
      {
        question: "Can I compress PNG screenshots under 100 KB here?",
        answer:
          "Yes. Drop any PNG screenshot—by default it outputs a compact JPEG ≤ 100 KB, or toggle Output Format to WebP to preserve transparent backgrounds under 100 KB.",
      },
      {
        question: "Is there any daily limit on how many images I can compress?",
        answer:
          "None. There are no quotas, accounts, watermarks, or server limits because compression runs on your own device hardware.",
      },
      {
        question: "Will this work offline once the page loads?",
        answer:
          "Yes. This site is a local-first PWA—once loaded, you can keep compressing images to 100 KB even without an internet connection.",
      },
    ],
    relatedKeys: [
      "compress-image-to-50kb",
      "compress-image-to-200kb",
      "jpg-to-webp",
      "bulk-image-compressor",
    ],
  },
  "compress-image-to-200kb": {
    key: "compress-image-to-200kb",
    href: "/compress-image-to-200kb",
    shortName: "Compress to 200 KB",
    breadcrumb: "Compress Image to 200 KB",
    titleLead: "Compress Image to 200 KB",
    titleAccent: "for fast web & e-commerce",
    subtitle:
      "Optimize Shopify products, WordPress hero banners, and high-res photos under 200 KB locally in your browser—zero uploads, batch ZIP export.",
    initialQuality: 70,
    initialFormat: "auto",
    initialTargetSizeKB: 200,
    overviewHeading: "Keep Hero Banners & Product Photos Under 200 KB",
    overviewParagraphs: [
      "200 KB is the golden ceiling for high-resolution hero banners, Shopify product pages, real-estate listings, and modern web publishing. Keeping your Largest Contentful Paint (LCP) hero asset below 200 KB dramatically improves Google PageSpeed Insights mobile scores without sacrificing crisp photography.",
      "This page launches in Target 200 KB + Auto mode: JPEGs and WebPs stay in their native format while heavy PNGs automatically convert to WebP with transparency preserved—all tuned automatically to land cleanly at or below 200 KB.",
      "Process entire product shoots in a single local batch and save everything into a cleanly named ZIP archive with zero upload wait times.",
    ],
    benchmarkHeading: "200 KB Target Mode Benchmarks",
    benchmarks: [
      {
        scenario: "E-commerce hero banner (1920×1080 JPG)",
        originalSize: "2.80 MB",
        optimizedSize: "189 KB",
        reduction: "-93.3%",
      },
      {
        scenario: "Retina SaaS UI screenshot (PNG → WebP)",
        originalSize: "2.42 MB",
        optimizedSize: "186 KB",
        reduction: "-92.3%",
      },
      {
        scenario: "Product gallery photo (2000×2000 JPG)",
        originalSize: "1.95 MB",
        optimizedSize: "192 KB",
        reduction: "-90.2%",
      },
    ],
    tipsHeading: "Best Practices for 200 KB Web & Store Assets",
    tips: [
      {
        title: "Ideal for Shopify & WooCommerce Galleries",
        detail:
          "Keeping every product image under 200 KB cuts mobile collection-page weight by 70–85% while keeping fabric and label details crisp.",
      },
      {
        title: "Use WebP Output for Maximum Detail",
        detail:
          "Select WebP in Output Format when publishing to modern CMS platforms to retain noticeably higher detail inside 200 KB.",
      },
      {
        title: "Switch to JPEG for Strict Marketplace Portals",
        detail:
          "If a marketplace or directory requires .jpg files under 200 KB, click JPEG once to re-encode your whole batch locally.",
      },
      {
        title: "Smart Size Guard Protects Already-Lean Files",
        detail:
          "If an image in your batch is already 120 KB, it stays lean and never gets bloated back up toward 200 KB.",
      },
    ],
    faqs: [
      {
        question: "Is 200 KB good for website hero images and SEO?",
        answer:
          "Yes. Keeping above-the-fold hero images under 150–200 KB helps achieve green Largest Contentful Paint (LCP under 2.5s) in Google Core Web Vitals.",
      },
      {
        question: "Will transparent PNGs stay transparent under 200 KB?",
        answer:
          "Yes. Auto mode converts PNG files to WebP, preserving full alpha transparency while easily fitting complex graphics under 200 KB.",
      },
      {
        question: "Can I drop 30 product photos and compress them all under 200 KB?",
        answer:
          "Yes. Drop your entire batch at once and click Download ZIP to export all optimized ≤ 200 KB files together.",
      },
      {
        question: "Are my store or client images stored on a server?",
        answer:
          "Never. All compression happens 100% client-side in your browser with zero remote uploads.",
      },
    ],
    relatedKeys: [
      "compress-image-to-100kb",
      "compress-image-to-500kb",
      "png-to-webp",
      "bulk-image-compressor",
    ],
  },
  "compress-image-to-500kb": {
    key: "compress-image-to-500kb",
    href: "/compress-image-to-500kb",
    shortName: "Compress to 500 KB",
    breadcrumb: "Compress Image to 500 KB",
    titleLead: "Compress Image to 500 KB",
    titleAccent: "with near-lossless sharpness",
    subtitle:
      "Shrink large camera photos, design portfolios, and PDF-bound scans under 500 KB right in your browser—100% local privacy and batch ZIP download.",
    initialQuality: 75,
    initialFormat: "auto",
    initialTargetSizeKB: 500,
    overviewHeading: "High-Resolution Compression Under a 500 KB Cap",
    overviewParagraphs: [
      "When you need crisp editorial photography, detailed architectural shots, or high-resolution document scans that must stay under a 500 KB upload cap, 500 KB provides ample bitrate for virtually indistinguishable visual quality compared to multi-megabyte camera originals.",
      "Pre-configured with Target 500 KB mode, Image Compressor searches for the highest visual quality setting that keeps every file strictly beneath 500 KB—stripping bloated EXIF metadata and cutting 4 MB–10 MB originals by 85–95% right on your device.",
      "Perfect for real-estate portals, print-proof previews, client review decks, and strict corporate upload portals.",
    ],
    benchmarkHeading: "500 KB Target Mode Benchmarks",
    benchmarks: [
      {
        scenario: "DSLR RAW-exported JPG (5472×3648)",
        originalSize: "6.40 MB",
        optimizedSize: "478 KB",
        reduction: "-92.5%",
      },
      {
        scenario: "4K Retina design mockup PNG → WebP",
        originalSize: "4.20 MB",
        optimizedSize: "445 KB",
        reduction: "-89.4%",
      },
      {
        scenario: "Multi-detail interior photo (4032×3024)",
        originalSize: "3.90 MB",
        optimizedSize: "482 KB",
        reduction: "-87.6%",
      },
    ],
    tipsHeading: "Tips for Near-Lossless 500 KB Exports",
    tips: [
      {
        title: "Ideal for Portfolios & Real-Estate Listings",
        detail:
          "500 KB preserves rich color gradients, textures, and crisp fine lines while slashing upload wait times across multi-photo listings.",
      },
      {
        title: "Keep Auto Mode for Mixed Folders",
        detail:
          "Auto mode preserves native JPEG and WebP formats while automatically converting multi-megabyte PNGs to transparent WebP.",
      },
      {
        title: "Toggle JPEG for Legacy Enterprise Portals",
        detail:
          "If a corporate portal strictly demands .jpg files under 500 KB, click JPEG once to convert and cap every image in the batch.",
      },
      {
        title: "Private Processing for Client Proofs",
        detail:
          "Unreleased campaign photography and confidential scans stay strictly in your browser memory—never uploaded to third-party servers.",
      },
    ],
    faqs: [
      {
        question: "Will reducing a 5 MB photo to 500 KB look pixelated?",
        answer:
          "Usually no. At 500 KB, modern JPEG and WebP encoders retain crisp high-resolution detail that looks virtually identical to a 5 MB camera file on desktop and mobile displays.",
      },
      {
        question: "Does Target 500 KB resize my photo dimensions?",
        answer:
          "Our engine always tries lowering encoder quality at full resolution first, and only scales down dimensions if even low quality at original megapixels cannot fit under 500 KB.",
      },
      {
        question: "Can I compress a batch of 20 photos to 500 KB each?",
        answer:
          "Yes. Drop all 20 photos together, verify each individual file's savings card, and export them all in a single ZIP file.",
      },
      {
        question: "Is there a maximum input file size limit?",
        answer:
          "No artificial limits—processing runs directly on your device hardware so practical limits depend only on your browser's available RAM.",
      },
    ],
    relatedKeys: [
      "compress-image-to-200kb",
      "compress-image-to-1mb",
      "compress-jpg",
      "bulk-image-compressor",
    ],
  },
  "compress-image-to-1mb": {
    key: "compress-image-to-1mb",
    href: "/compress-image-to-1mb",
    shortName: "Compress to 1 MB",
    breadcrumb: "Compress Image to 1 MB",
    titleLead: "Compress Image to 1 MB",
    titleAccent: "locally at full sharpness",
    subtitle:
      "Shrink heavy 4K DSLR, iPhone, and PNG exports below 1 MB right in your browser—100% on-device, zero uploads, and batch ZIP export.",
    initialQuality: 80,
    initialFormat: "auto",
    initialTargetSizeKB: 1024,
    overviewHeading: "Shrink Heavy Multi-Megabyte Photos Below 1 MB Effortlessly",
    overviewParagraphs: [
      "Modern 48-megapixel smartphone cameras and full-frame mirrorless bodies regularly generate 6 MB to 15 MB photos that bounce from email servers, stall cloud portals, and exceed 1 MB submission limits.",
      "With Target Size pre-configured to 1 MB (1,024 KB), Image Compressor delivers near-original photographic clarity while guaranteeing every output stays cleanly below 1 MB—processed instantaneously inside your local browser with zero upload bandwidth.",
      "Whether you are sending photo proofs by email, submitting insurance claim evidence, or uploading gallery images to a portal with a 1 MB ceiling, every pixel remains strictly private on your device.",
    ],
    benchmarkHeading: "1 MB Target Mode Benchmarks",
    benchmarks: [
      {
        scenario: "48 MP phone camera JPEG (8064×6048)",
        originalSize: "11.4 MB",
        optimizedSize: "962 KB",
        reduction: "-91.6%",
      },
      {
        scenario: "Full-frame DSLR wedding photo",
        originalSize: "8.20 MB",
        optimizedSize: "985 KB",
        reduction: "-88.0%",
      },
      {
        scenario: "4K Figma showcase PNG → WebP",
        originalSize: "5.35 MB",
        optimizedSize: "890 KB",
        reduction: "-83.4%",
      },
    ],
    tipsHeading: "Tips for Ultra-Crisp 1 MB Compression",
    tips: [
      {
        title: "Save 80–90% Email Attachment Weight",
        detail:
          "Shrinking 10 photos from 8 MB each down to under 1 MB lets you attach the entire set in a single standard email without cloud-drive links.",
      },
      {
        title: "Automatic GPS & Camera Metadata Removal",
        detail:
          "Stripping hidden EXIF tags keeps personal location history private while preserving clean visual pixels.",
      },
      {
        title: "Zero Upload Time on Slow Connections",
        detail:
          "Uploading ten 10 MB files to a cloud compressor means waiting on 100 MB of upload bandwidth—local compression finishes in seconds even offline.",
      },
      {
        title: "Fine-Tune Anywhere From 5 KB to 10 MB",
        detail:
          "Need 2 MB or 750 KB instead? Type any custom KB value in the toolbar to re-compress your batch immediately.",
      },
    ],
    faqs: [
      {
        question: "How much quality is lost when compressing an 8 MB photo to 1 MB?",
        answer:
          "At 1 MB, quality loss is virtually invisible to the human eye—most of the removed weight is redundant camera sensor noise and unnecessary EXIF metadata.",
      },
      {
        question: "Will images already smaller than 1 MB stay untouched?",
        answer:
          "When keeping the same format, Smart Size Guard ensures files never grow larger than their original size.",
      },
      {
        question: "Can I output strictly .jpg files under 1 MB?",
        answer:
          "Yes. Click JPEG in Output Format to force every compressed image into a standard .jpg file below 1 MB.",
      },
      {
        question: "Does this tool add any watermark or require sign-up?",
        answer:
          "No watermarks, no accounts, and no file limits—ever.",
      },
    ],
    relatedKeys: [
      "compress-image-to-500kb",
      "compress-jpg",
      "remove-exif-metadata",
      "bulk-image-compressor",
    ],
  },
  "jpg-to-webp": {
    key: "jpg-to-webp",
    href: "/jpg-to-webp",
    shortName: "JPG to WebP",
    breadcrumb: "JPG to WebP",
    titleLead: "Convert JPG to WebP",
    titleAccent: "locally for faster Core Web Vitals",
    subtitle:
      "Batch-convert JPEG photos into lightweight next-gen WebP files 25–35% smaller directly in your browser—zero uploads, instant ZIP download.",
    initialQuality: 75,
    initialFormat: "webp",
    overviewHeading: "Why Converting JPG to WebP Accelerates Websites & SEO",
    overviewParagraphs: [
      "Google PageSpeed Insights and Lighthouse explicitly recommend serving photographic assets in next-gen formats like WebP. Compared to traditional JPEG encoding at identical visual fidelity, WebP typically cuts file weight by an additional 25% to 35%.",
      "This converter pre-sets Output Format to WebP at 75% quality—so you can drop entire folders of camera JPEGs, hero banners, and blog photos and convert them into production-ready .webp assets right inside your browser without uploading a single byte.",
      "With native WebP support across more than 97% of global browsers (Chrome, Safari, Firefox, Edge, iOS, and Android), switching your photo pipeline from JPG to WebP is one of the highest-impact performance upgrades you can make.",
    ],
    benchmarkHeading: "JPG to WebP Conversion Benchmarks (75% Quality)",
    benchmarks: [
      {
        scenario: "Hero lifestyle photo (1920×1080 JPG)",
        originalSize: "1.35 MB JPG",
        optimizedSize: "148 KB WebP",
        reduction: "-89.0%",
      },
      {
        scenario: "Already-optimized web JPG (75% quality)",
        originalSize: "240 KB JPG",
        optimizedSize: "162 KB WebP",
        reduction: "-32.5%",
      },
      {
        scenario: "20-photo Shopify product batch",
        originalSize: "28.4 MB JPG",
        optimizedSize: "3.90 MB WebP",
        reduction: "-86.3%",
      },
    ],
    tipsHeading: "Best Practices When Converting JPG to WebP",
    tips: [
      {
        title: "Use 75% for Sharp Hero & Product Photos",
        detail:
          "75% WebP retains fine fabric textures, skin tones, and clean gradients while cutting payloads dramatically compared to JPEG.",
      },
      {
        title: "Drop to 60% for Grid Cards & Thumbnails",
        detail:
          "For blog card grids and mobile feeds, Balanced (60%) WebP shaves even more bytes with negligible visual difference.",
      },
      {
        title: "Combine With Target 100 KB or 200 KB Mode",
        detail:
          "Need every converted WebP hero to stay strictly under 150 KB? Set Target Size in the toolbar for automatic per-image tuning.",
      },
      {
        title: "Keep Clean Filenames in Batch ZIPs",
        detail:
          "Every converted image receives a clean .webp filename with automatic collision prevention inside compressed_images.zip.",
      },
    ],
    faqs: [
      {
        question: "How much smaller is WebP compared to JPG?",
        answer:
          "At equivalent perceptual quality, WebP averages 25% to 35% smaller than already-optimized JPEGs, and 75% to 88% smaller than straight-from-camera JPEGs.",
      },
      {
        question: "Does converting JPG to WebP hurt image sharpness?",
        answer:
          "At 75–80% quality, WebP preserves sharp edges and smooth color transitions while producing noticeably smaller files than JPEG.",
      },
      {
        question: "Does Safari support WebP images now?",
        answer:
          "Yes. Safari on macOS and iOS has natively supported WebP since 2020 (Safari 14+), alongside Chrome, Firefox, and Edge.",
      },
      {
        question: "Are my photos uploaded to a server during conversion?",
        answer:
          "Never. All JPG-to-WebP conversion runs locally in your browser using native Canvas WebP encoding.",
      },
    ],
    relatedKeys: [
      "png-to-webp",
      "webp-to-jpg",
      "compress-webp",
      "compress-image-to-200kb",
    ],
  },
  "webp-to-jpg": {
    key: "webp-to-jpg",
    href: "/webp-to-jpg",
    shortName: "WebP to JPG",
    breadcrumb: "WebP to JPG",
    titleLead: "Convert WebP to JPG",
    titleAccent: "instantly in your browser",
    subtitle:
      "Turn .webp downloads into universally compatible .jpg images locally on your device—zero server uploads, high quality, batch ZIP export.",
    initialQuality: 85,
    initialFormat: "jpeg",
    overviewHeading: "Fast Local WebP to JPG Conversion for Universal Compatibility",
    overviewParagraphs: [
      "Many modern websites save images in WebP format, which is great for web speed—but older desktop photo editors, print kiosks, email templates, government upload forms, and presentation tools frequently reject .webp files.",
      "This converter pre-selects JPEG output at 85% high quality so you can convert single WebP downloads or entire batches into universally accepted .jpg files in milliseconds directly on your device—with zero upload delays or privacy risks.",
      "Need the resulting JPGs to fit under a strict portal limit? Enable Target Size mode (50 KB, 100 KB, or 200 KB) right in the toolbar while converting from WebP to JPG in a single step.",
    ],
    benchmarkHeading: "WebP to JPG Conversion Defaults (85% High Quality)",
    benchmarks: [
      {
        scenario: "Downloaded web photograph (1600×1066)",
        originalSize: "190 KB WebP",
        optimizedSize: "245 KB JPG",
        reduction: "Universal .jpg",
      },
      {
        scenario: "Oversized lossless WebP export",
        originalSize: "1.82 MB WebP",
        optimizedSize: "410 KB JPG",
        reduction: "-77.5%",
      },
      {
        scenario: "WebP converted to 100 KB Target JPG",
        originalSize: "340 KB WebP",
        optimizedSize: "96 KB JPG",
        reduction: "-71.8%",
      },
    ],
    tipsHeading: "Tips for Clean WebP to JPG Conversion",
    tips: [
      {
        title: "85% Preserves Maximum Photographic Detail",
        detail:
          "Because WebP images are often already lossy, starting at 85% avoids introducing extra compression artifacts during format conversion.",
      },
      {
        title: "Need Transparency? Use WebP to PNG Instead",
        detail:
          "JPEG does not support alpha transparency. If your WebP has a transparent background, switch Output Format to PNG to preserve transparency.",
      },
      {
        title: "Convert Entire Folders With Batch ZIP",
        detail:
          "Drag dozens of saved .webp files onto the page and download them all as standard .jpg images in one ZIP archive.",
      },
      {
        title: "Works Completely Offline",
        detail:
          "No file size caps, no cloud upload queues, and zero tracking—every conversion happens in browser memory.",
      },
    ],
    faqs: [
      {
        question: "Why won't my app or website accept .webp images?",
        answer:
          "While web browsers support WebP widely, many legacy desktop programs, print services, email clients, and older CMS uploaders still only accept .jpg or .png files.",
      },
      {
        question: "What happens to transparent areas when converting WebP to JPG?",
        answer:
          "JPEG does not support transparency, so transparent pixels flatten onto a solid background. If you need to keep transparency, use our WebP to PNG converter instead.",
      },
      {
        question: "Can I convert multiple WebP files to JPG at once?",
        answer:
          "Yes. Drop as many WebP files as you need and click Download ZIP to save all converted .jpg files together.",
      },
      {
        question: "Are my WebP images sent to a remote server?",
        answer:
          "No. Conversion runs 100% locally in your browser.",
      },
    ],
    relatedKeys: [
      "webp-to-png",
      "compress-webp",
      "compress-jpg",
      "png-to-jpg",
    ],
  },
  "webp-to-png": {
    key: "webp-to-png",
    href: "/webp-to-png",
    shortName: "WebP to PNG",
    breadcrumb: "WebP to PNG",
    titleLead: "Convert WebP to PNG",
    titleAccent: "with transparency preserved",
    subtitle:
      "Convert WebP stickers, logos, and transparent graphics into lossless PNG files locally in your browser—zero uploads, instant batch ZIP.",
    initialQuality: 95,
    initialFormat: "png",
    overviewHeading: "Lossless Local WebP to PNG Conversion With Full Alpha Transparency",
    overviewParagraphs: [
      "When you download a transparent logo, icon, UI asset, or sticker in .webp format and need to edit it in older Photoshop versions, PowerPoint, Keynote, print workflows, or video editors, PNG is the universal lossless standard.",
      "This tool pre-selects lossless PNG output so your WebP files decode and re-encode directly inside your browser while keeping crisp 8-bit alpha-channel transparency intact—with zero server uploads or watermarks.",
      "Every converted image renders over our built-in transparency checkerboard preview so you can confirm transparent edges immediately before saving.",
    ],
    benchmarkHeading: "WebP to PNG Compatibility Highlights",
    benchmarks: [
      {
        scenario: "Transparent logo / sticker (1024×1024)",
        originalSize: "145 KB WebP",
        optimizedSize: "Lossless PNG (Alpha intact)",
        reduction: "100% compatible",
      },
      {
        scenario: "UI screenshot / diagram (1920×1080)",
        originalSize: "210 KB WebP",
        optimizedSize: "Lossless PNG (Crisp text)",
        reduction: "Zero re-loss",
      },
      {
        scenario: "Batch icon kit (15 WebP files)",
        originalSize: "1.1 MB WebP",
        optimizedSize: "15 PNGs in 1 ZIP",
        reduction: "Instant local export",
      },
    ],
    tipsHeading: "When to Choose WebP to PNG vs. WebP to JPG",
    tips: [
      {
        title: "Choose PNG for Transparent Logos & Cutouts",
        detail:
          "PNG preserves full alpha transparency with zero background flattening—essential for slides, design tools, and overlays.",
      },
      {
        title: "Choose PNG Before Further Image Editing",
        detail:
          "Converting to lossless PNG avoids adding a second round of lossy artifacts before editing in desktop apps.",
      },
      {
        title: "Switch to JPG for Regular Photos",
        detail:
          "For non-transparent photographs where small file size matters, click JPEG in Output Format for much smaller output files.",
      },
      {
        title: "Verify Transparency in Lightbox View",
        detail:
          "Click any preview card to zoom in and inspect transparent cutouts before downloading.",
      },
    ],
    faqs: [
      {
        question: "Does converting WebP to PNG keep transparent backgrounds?",
        answer:
          "Yes. PNG natively preserves full alpha-channel transparency from transparent WebP images.",
      },
      {
        question: "Why is the output PNG file larger than the source WebP?",
        answer:
          "WebP uses aggressive lossy/predictive compression while PNG is strictly lossless. Larger PNG byte counts are completely normal when prioritizing lossless editing compatibility.",
      },
      {
        question: "Can I also convert JPG images to PNG on this page?",
        answer:
          "Yes. Because Output Format defaults to PNG here, dropping any WebP or JPG file converts it into a clean .png locally.",
      },
      {
        question: "Is WebP to PNG conversion completely private?",
        answer:
          "Yes. All decoding and PNG generation runs inside your browser with zero uploads to any server.",
      },
    ],
    relatedKeys: [
      "webp-to-jpg",
      "png-to-webp",
      "compress-png",
      "compress-webp",
    ],
  },
  "png-to-jpg": {
    key: "png-to-jpg",
    href: "/png-to-jpg",
    shortName: "PNG to JPG",
    breadcrumb: "PNG to JPG",
    titleLead: "Convert PNG to JPG",
    titleAccent: "locally and cut file size fast",
    subtitle:
      "Turn oversized PNG screenshots and photos into compact, universally compatible JPG files right in your browser—zero uploads, batch ZIP export.",
    initialQuality: 85,
    initialFormat: "jpeg",
    overviewHeading: "Shrink Massive PNG Files by Converting to JPG Locally",
    overviewParagraphs: [
      "Desktop screenshots, screen recordings, and exported photos saved as PNG routinely weigh 2 MB to 6 MB because PNG stores pixels losslessly. When you do not need a transparent background, converting PNG to JPG cuts file size by 70% to 90% instantly while remaining compatible with every device, email client, and portal on earth.",
      "This converter defaults to JPEG output at 85% quality so text, charts, and photographs remain crisp while dropping megabytes of unnecessary weight—processed 100% locally in your browser with zero remote uploads.",
      "Need to hit a specific upload limit like 50 KB or 100 KB? Click any Target Size preset in the toolbar to convert PNG to JPG and guarantee the exact maximum KB size in one step.",
    ],
    benchmarkHeading: "PNG to JPG Conversion Benchmarks (85% Quality)",
    benchmarks: [
      {
        scenario: "Retina desktop screenshot (2560×1440)",
        originalSize: "2.42 MB PNG",
        optimizedSize: "495 KB JPG",
        reduction: "-79.5%",
      },
      {
        scenario: "Exported photographic PNG (2000×1500)",
        originalSize: "4.10 MB PNG",
        optimizedSize: "412 KB JPG",
        reduction: "-90.0%",
      },
      {
        scenario: "PNG document scan → Target 100 KB JPG",
        originalSize: "1.85 MB PNG",
        optimizedSize: "94 KB JPG",
        reduction: "-94.9%",
      },
    ],
    tipsHeading: "Best Settings for Converting PNG to JPG",
    tips: [
      {
        title: "Keep 80–85% for Screenshots With Text",
        detail:
          "Higher JPEG quality prevents ringing halos around sharp UI fonts while still shrinking PNG screenshots by 70–85%.",
      },
      {
        title: "Use WebP Instead If You Need Transparency",
        detail:
          "Because JPG does not support transparency, click WebP in Output Format if your PNG has a transparent cutout background.",
      },
      {
        title: "Paste Screenshots Straight From Clipboard",
        detail:
          "Copy any PNG screenshot and press Ctrl+V (Cmd+V on macOS) to convert it into a lightweight .jpg immediately.",
      },
      {
        title: "Combine With Target KB for Form Uploads",
        detail:
          "Select 50 KB or 100 KB in Target Size to convert heavy PNG phone screenshots into portal-ready JPGs in one click.",
      },
    ],
    faqs: [
      {
        question: "How much smaller is a JPG compared to a PNG?",
        answer:
          "Photographic PNGs and Retina screenshots typically shrink by 70% to 90% when converted to 80–85% quality JPEG.",
      },
      {
        question: "Can I keep a transparent background when converting PNG to JPG?",
        answer:
          "No—the JPEG standard does not support alpha transparency. Use our PNG to WebP converter if you need tiny files with transparency preserved.",
      },
      {
        question: "Can I batch-convert 50 PNG files to JPG at once?",
        answer:
          "Yes. Drop all 50 PNGs at once and export every converted .jpg together in a single ZIP archive.",
      },
      {
        question: "Are my PNG screenshots uploaded anywhere?",
        answer:
          "Never. Conversion runs 100% locally in your browser with zero network uploads.",
      },
    ],
    relatedKeys: [
      "png-to-webp",
      "compress-png",
      "compress-jpg",
      "compress-image-to-100kb",
    ],
  },
  "remove-exif-metadata": {
    key: "remove-exif-metadata",
    href: "/remove-exif-metadata",
    shortName: "Remove EXIF Data",
    breadcrumb: "Remove EXIF Metadata",
    titleLead: "Remove EXIF Metadata",
    titleAccent: "100% privately on your device",
    subtitle:
      "Strip hidden GPS coordinates, camera serial numbers, timestamps, and device metadata from JPG, PNG, and WebP photos locally before sharing online.",
    initialQuality: 92,
    initialFormat: "auto",
    overviewHeading: "Why You Should Strip EXIF Metadata Locally Before Sharing Photos",
    overviewParagraphs: [
      "Every smartphone and digital camera embeds invisible EXIF metadata inside your photos: exact GPS latitude/longitude coordinates (often your home or workplace), capture timestamps, phone model, lens specs, and sometimes embedded preview thumbnails.",
      "Uploading private photos to a cloud EXIF stripper defeats the purpose of privacy—you end up sending your GPS location and original image to a third-party server. Image Compressor re-encodes pixels cleanly through your local HTML5 browser canvas at 92% near-lossless quality, stripping all hidden EXIF/GPS headers completely on your device with zero bytes transmitted over the network.",
      "Bonus benefit: removing bloated EXIF blocks and embedded camera thumbnails also trims 15 KB to 150 KB of dead weight from every photo automatically.",
    ],
    benchmarkHeading: "What Gets Removed During Local Canvas Re-Encoding",
    benchmarks: [
      {
        scenario: "GPS latitude, longitude & altitude",
        originalSize: "Embedded in EXIF",
        optimizedSize: "100% Stripped",
        reduction: "Location protected",
      },
      {
        scenario: "Camera model, serial & software tags",
        originalSize: "Embedded in EXIF/XMP",
        optimizedSize: "100% Stripped",
        reduction: "Device anonymized",
      },
      {
        scenario: "Original capture date & thumbnail blob",
        originalSize: "15–120 KB overhead",
        optimizedSize: "0 KB overhead",
        reduction: "Clean pixel file",
      },
    ],
    tipsHeading: "Privacy Best Practices When Cleaning Photo Metadata",
    tips: [
      {
        title: "Near-Lossless 92% Quality by Default",
        detail:
          "This page starts at 92% quality so you strip EXIF metadata while keeping virtually untouched visual sharpness—or lower the slider to shrink file size too.",
      },
      {
        title: "Verify Zero Network Activity",
        detail:
          "Because our site runs offline as a local PWA with strict CSP, you can even turn off Wi-Fi before dropping sensitive photos to strip metadata.",
      },
      {
        title: "Clean Marketplace & Classifieds Photos",
        detail:
          "Always strip GPS tags before posting photos to classified listings, forums, dating apps, or public blog articles.",
      },
      {
        title: "Batch Clean Entire Photo Folders",
        detail:
          "Drop dozens of photos at once and export a clean, metadata-free ZIP archive in seconds.",
      },
    ],
    faqs: [
      {
        question: "Does this remove GPS location from iPhone and Android photos?",
        answer:
          "Yes. Re-encoding photos through your browser's local canvas pipeline strips GPS coordinates, camera make/model, lens data, and EXIF/XMP metadata completely.",
      },
      {
        question: "Why shouldn't I use a server-based EXIF remover?",
        answer:
          "Server-based tools require uploading your unstripped photo—along with your exact GPS location—to a remote server. Local on-device stripping never transmits your files anywhere.",
      },
      {
        question: "Does removing EXIF data visibly degrade my photo?",
        answer:
          "At this page's default 92% quality, visual differences are virtually imperceptible while removing all hidden metadata tags.",
      },
      {
        question: "Can I strip EXIF metadata and also compress under 100 KB?",
        answer:
          "Yes. Pick any Target Size preset (like 100 KB or 200 KB) to strip metadata and cap file size in a single local pass.",
      },
    ],
    relatedKeys: [
      "compress-jpg",
      "compress-image-to-50kb",
      "compress-image-to-1mb",
      "bulk-image-compressor",
    ],
  },
  "bulk-image-compressor": {
    key: "bulk-image-compressor",
    href: "/bulk-image-compressor",
    shortName: "Bulk Compressor",
    breadcrumb: "Bulk Image Compressor",
    titleLead: "Bulk Image Compressor",
    titleAccent: "with unlimited batch ZIP export",
    subtitle:
      "Compress dozens of JPG, PNG, and WebP images at once directly on your device—zero upload queues, zero daily file caps, one-click ZIP download.",
    initialQuality: 65,
    initialFormat: "auto",
    overviewHeading: "Unlimited Local Batch Image Compression Without Cloud Bottlenecks",
    overviewParagraphs: [
      "Most online image compressors cap free users at 10 or 20 images per batch, impose 5 MB per-file limits, and force you to wait while every file uploads to and downloads back from a remote queue.",
      "Image Compressor processes your entire batch locally on your own CPU/GPU inside the browser—meaning zero upload bandwidth, zero per-day quotas, and zero watermarks. Drop 30, 50, or 100 mixed JPG, PNG, and WebP files, adjust quality or Target Size once, remove individual items if needed, and export one clean compressed_images.zip archive.",
      "Smart duplicate-filename handling ensures mixed files sharing a base name (like product.png and product.jpg converted to WebP) never overwrite each other inside your ZIP.",
    ],
    benchmarkHeading: "Bulk Batch Compression Speed & Savings Examples",
    benchmarks: [
      {
        scenario: "25 Shopify product JPEGs (2 MB avg)",
        originalSize: "50.0 MB total",
        optimizedSize: "9.8 MB ZIP",
        reduction: "-80.4%",
      },
      {
        scenario: "15 Retina PNG screenshots → WebP",
        originalSize: "34.5 MB total",
        optimizedSize: "4.1 MB ZIP",
        reduction: "-88.1%",
      },
      {
        scenario: "40 mixed blog assets (Auto · 65%)",
        originalSize: "62.0 MB total",
        optimizedSize: "10.6 MB ZIP",
        reduction: "-82.9%",
      },
    ],
    tipsHeading: "Workflow Tips for Large Image Batches",
    tips: [
      {
        title: "Append Extra Files Without Starting Over",
        detail:
          "Drop a second folder of images anytime—they append smoothly to your existing results and rebuild the batch ZIP automatically.",
      },
      {
        title: "Switch Format or Target KB Across the Entire Batch",
        detail:
          "Changing quality, output format, or Target KB re-optimizes every loaded image simultaneously with live progress tracking.",
      },
      {
        title: "Review Per-Image Savings Bars Before Export",
        detail:
          "Every card shows original vs. optimized bytes, percentage saved, and a one-click remove button if you want to exclude a file from the ZIP.",
      },
      {
        title: "Zero Cloud Wait Time on Slow Wi-Fi",
        detail:
          "Compressing 60 MB locally takes seconds with zero internet upload—and continues working even if you go completely offline.",
      },
    ],
    faqs: [
      {
        question: "How many images can I compress in one batch?",
        answer:
          "There are no artificial file-count caps or paywalls. Because processing runs locally on your own computer or phone, batch capacity depends only on your device's available memory.",
      },
      {
        question: "Can I mix JPG, PNG, and WebP files in the same batch?",
        answer:
          "Yes. In Auto mode, JPG and WebP files keep their native format while PNGs convert to lightweight WebP—or lock Output Format to WebP or JPEG to standardize the whole batch.",
      },
      {
        question: "How does Download ZIP handle duplicate filenames?",
        answer:
          "If two files would produce the same output filename inside the ZIP, our exporter automatically appends a clean numeric suffix so no image is ever overwritten.",
      },
      {
        question: "Is batch compression free for commercial websites and clients?",
        answer:
          "Yes. Image Compressor is 100% free with no watermarks or commercial restrictions.",
      },
    ],
    relatedKeys: [
      "compress-jpg",
      "compress-png",
      "png-to-webp",
      "compress-image-to-200kb",
    ],
  },
};

export const FORMAT_PAGE_LIST: FormatPageConfig[] = Object.values(FORMAT_PAGES);
