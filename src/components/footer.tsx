const GITHUB_REPO_URL = "https://github.com/Joshua-Adrab/image-compressor";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-border text-muted-foreground mt-16 w-full border-t">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-2.5 sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              className="text-foreground inline-flex items-center gap-2 text-sm font-semibold tracking-tight"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-6 shrink-0 text-black dark:text-white"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M15 8h.01" />
                <path d="M11 21h-5a3 3 0 0 1 -3 -3v-12a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v5.5" />
                <path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l2 2" />
                <path d="M17.8 20.817l-2.172 1.138a.392 .392 0 0 1 -.568 -.41l.415 -2.411l-1.757 -1.707a.389 .389 0 0 1 .217 -.665l2.428 -.352l1.086 -2.193a.392 .392 0 0 1 .702 0l1.086 2.193l2.428 .352a.39 .39 0 0 1 .217 .665l-1.757 1.707l.414 2.41a.39 .39 0 0 1 -.567 .411l-2.172 -1.138z" />
              </svg>
              Image Compressor
            </a>
            <p className="text-xs leading-relaxed">
              Free, open-source client-side image optimizer. Compress JPG, PNG,
              and WebP files directly on your device with zero server uploads.
            </p>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand inline-block text-xs font-medium hover:underline"
            >
              View source on GitHub
            </a>
          </div>

          <nav aria-label="Format tools" className="space-y-2.5">
            <p className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Compress &amp; Convert
            </p>
            <ul className="space-y-0.5 text-xs">
              <li>
                <a
                  href="/compress-jpg"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress JPG &amp; JPEG
                </a>
              </li>
              <li>
                <a
                  href="/compress-png"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress PNG
                </a>
              </li>
              <li>
                <a
                  href="/compress-webp"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress WebP
                </a>
              </li>
              <li>
                <a
                  href="/png-to-webp"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  PNG to WebP
                </a>
              </li>
              <li>
                <a
                  href="/jpg-to-webp"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  JPG to WebP
                </a>
              </li>
              <li>
                <a
                  href="/webp-to-jpg"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  WebP to JPG
                </a>
              </li>
              <li>
                <a
                  href="/webp-to-png"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  WebP to PNG
                </a>
              </li>
              <li>
                <a
                  href="/png-to-jpg"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  PNG to JPG
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Target file size tools" className="space-y-2.5">
            <p className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Compress by Size
            </p>
            <ul className="space-y-0.5 text-xs">
              <li>
                <a
                  href="/compress-image-to-20kb"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress to 20 KB
                </a>
              </li>
              <li>
                <a
                  href="/compress-image-to-50kb"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress to 50 KB
                </a>
              </li>
              <li>
                <a
                  href="/compress-image-to-100kb"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress to 100 KB
                </a>
              </li>
              <li>
                <a
                  href="/compress-image-to-200kb"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress to 200 KB
                </a>
              </li>
              <li>
                <a
                  href="/compress-image-to-500kb"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress to 500 KB
                </a>
              </li>
              <li>
                <a
                  href="/compress-image-to-1mb"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress to 1 MB
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Utilities and guides" className="space-y-2.5">
            <p className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Utilities &amp; Guides
            </p>
            <ul className="space-y-0.5 text-xs">
              <li>
                <a
                  href="/remove-exif-metadata"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Remove EXIF Metadata
                </a>
              </li>
              <li>
                <a
                  href="/bulk-image-compressor"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Bulk Image Compressor
                </a>
              </li>
              <li>
                <a
                  href="/guide"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Image Optimization Guide
                </a>
              </li>
              <li>
                <a
                  href="/#format-comparison"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  JPG vs PNG vs WebP
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company and legal" className="space-y-2.5">
            <p className="text-foreground text-xs font-semibold tracking-wider uppercase">
              About &amp; Legal
            </p>
            <ul className="space-y-0.5 text-xs">
              <li>
                <a
                  href="/about"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Contact &amp; Support
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-border mt-8 flex flex-col items-center justify-between gap-2 border-t pt-5 text-center text-xs sm:flex-row">
          <p>
            © {year} Image Compressor. All image processing happens locally on
            your device.
          </p>
          <p>MIT Open Source · Web, Desktop &amp; Android</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
