import PageLayout from "@/components/page-layout";
import { ChevronRight } from "lucide-react";

const TermsOfServicePage = () => {
  return (
    <PageLayout activePage="terms">
      <article className="mx-auto max-w-3xl py-10">
        <nav
          aria-label="Breadcrumb"
          className="text-muted-foreground mb-5 flex items-center gap-1.5 text-xs"
        >
          <a href="/" className="hover:text-brand transition-colors">
            Home
          </a>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-foreground font-medium">Terms of Service</span>
        </nav>

        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Terms of Service
          </h1>
          <p className="text-muted-foreground text-sm">
            Effective Date: December 2, 2026
          </p>
        </header>

        <div className="bg-card border-border mt-6 space-y-6 rounded-2xl border p-6 text-sm leading-7 shadow-xs sm:p-8">
          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              1. Acceptance of Terms
            </h2>
            <p className="text-muted-foreground">
              By accessing or using the Image Compressor website or native
              desktop/mobile applications, you agree to be bound by these Terms
              of Service. If you do not agree with these terms, please
              discontinue use of the service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              2. Description of Service
            </h2>
            <p className="text-muted-foreground">
              Image Compressor provides a free, client-side utility for
              compressing and converting supported image files (JPG, JPEG, PNG,
              and WebP) directly on your device, along with educational guides
              on web image optimization. We reserve the right to update, modify,
              or improve features at any time without prior notice.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              3. User Content &amp; Responsibility
            </h2>
            <p className="text-muted-foreground">
              You retain 100% ownership and copyright over every image you
              process using Image Compressor. Because files never leave your
              device, you are solely responsible for ensuring you have the legal
              right to process, convert, and distribute the images you select,
              and for keeping backups of your original source files.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              4. Intellectual Property
            </h2>
            <p className="text-muted-foreground">
              The Free Image Compressor web application, guides, and branding
              published on{" "}
              <strong className="text-foreground">
                freeimagecompressor.space
              </strong>{" "}
              are protected by applicable copyright and intellectual property
              laws. You may use the service for personal and commercial image
              optimization free of charge.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              5. Acceptable Use
            </h2>
            <p className="text-muted-foreground">
              You agree not to misuse the website, attempt to disrupt hosting
              infrastructure, scrape automated ad impressions, or engage in any
              activity that violates applicable laws or third-party advertising
              policies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              6. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p className="text-muted-foreground">
              Image Compressor is provided on an{" "}
              <strong className="text-foreground">&ldquo;AS IS&rdquo;</strong>{" "}
              and{" "}
              <strong className="text-foreground">
                &ldquo;AS AVAILABLE&rdquo;
              </strong>{" "}
              basis without warranties of any kind, express or implied,
              including merchantability, fitness for a particular purpose, or
              non-infringement. To the maximum extent permitted by law, the
              authors and contributors shall not be liable for any direct,
              indirect, incidental, or consequential damages—including data loss
              or visual compression artifacts—arising out of the use or
              inability to use the service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              7. Third-Party Links &amp; Advertisements
            </h2>
            <p className="text-muted-foreground">
              This website may contain links to third-party services and
              advertisements. We are not responsible for the content, accuracy,
              or privacy practices of external websites or advertisers. Please
              see our{" "}
              <a
                href="/privacy-policy.html"
                className="text-brand font-medium underline underline-offset-4"
              >
                Privacy Policy
              </a>{" "}
              for details on advertising cookies.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">8. Contact</h2>
            <p className="text-muted-foreground">
              Questions regarding these Terms of Service can be directed to our
              team via the{" "}
              <a
                href="/contact.html"
                className="text-brand font-medium underline underline-offset-4"
              >
                Contact page
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </PageLayout>
  );
};

export default TermsOfServicePage;
