import type { OutputFormat } from "@/types/image-compressor";

export type FormatPageKey =
  | "compress-jpg"
  | "compress-png"
  | "png-to-webp"
  | "compress-webp";

export interface FormatPageConfig {
  key: FormatPageKey;
  href: string;
  shortName: string;
  breadcrumb: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  initialQuality: number;
  initialFormat: OutputFormat;
  overviewHeading: string;
  overviewParagraphs: string[];
  tipsHeading: string;
  tips: { title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const FORMAT_PAGES: Record<FormatPageKey, FormatPageConfig> = {
  "compress-jpg": {
    key: "compress-jpg",
    href: "/compress-jpg.html",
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
  },
  "compress-png": {
    key: "compress-png",
    href: "/compress-png.html",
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
  },
  "png-to-webp": {
    key: "png-to-webp",
    href: "/png-to-webp.html",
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
  },
  "compress-webp": {
    key: "compress-webp",
    href: "/compress-webp.html",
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
        title: "Convert WebP to JPEG When Needed",
        detail:
          "Need to upload a WebP image to an older app or portal that rejects .webp? Toggle Output Format to JPEG for instant local conversion.",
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
        question: "Can I convert WebP files to JPG on this page?",
        answer:
          "Yes. Simply switch the Output Format toggle from WebP to JPEG and all loaded images will re-encode into compressed .jpg files locally.",
      },
      {
        question: "Is WebP compression completely private and offline?",
        answer:
          "Yes. Every file stays on your device from start to finish with zero server uploads, zero watermarks, and full offline functionality.",
      },
    ],
  },
};

export const FORMAT_PAGE_LIST: FormatPageConfig[] = [
  FORMAT_PAGES["compress-jpg"],
  FORMAT_PAGES["compress-png"],
  FORMAT_PAGES["png-to-webp"],
  FORMAT_PAGES["compress-webp"],
];
