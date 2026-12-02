const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-card border-border text-muted-foreground mt-16 w-full border-t">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
          </div>

          <div className="space-y-2.5">
            <h2 className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Tools &amp; Formats
            </h2>
            <ul className="space-y-0.5 text-xs">
              <li>
                <a
                  href="/#compressor"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Online Image Compressor
                </a>
              </li>
              <li>
                <a
                  href="/compress-jpg.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress JPG &amp; JPEG
                </a>
              </li>
              <li>
                <a
                  href="/compress-png.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress PNG
                </a>
              </li>
              <li>
                <a
                  href="/png-to-webp.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  PNG to WebP Converter
                </a>
              </li>
              <li>
                <a
                  href="/compress-webp.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Compress WebP
                </a>
              </li>
              <li>
                <a
                  href="/guide.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Image Optimization Guide
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Resources
            </h2>
            <ul className="space-y-0.5 text-xs">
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
              <li>
                <a
                  href="/about.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Contact &amp; Support
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-foreground text-xs font-semibold tracking-wider uppercase">
              Legal &amp; Privacy
            </h2>
            <ul className="space-y-0.5 text-xs">
              <li>
                <a
                  href="/privacy-policy.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms-of-service.html"
                  className="hover:text-brand inline-block py-1 transition-colors"
                >
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-border mt-8 flex items-center justify-center border-t pt-5 text-center text-xs">
          <p>
            © {year} Image Compressor. All image processing happens locally on
            your device.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
