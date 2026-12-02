import PageLayout from "@/components/page-layout";
import { ChevronRight } from "lucide-react";

const PrivacyPolicyPage = () => {
  return (
    <PageLayout activePage="privacy">
      <article className="mx-auto max-w-3xl py-10">
        <nav
          aria-label="Breadcrumb"
          className="text-muted-foreground mb-5 flex items-center gap-1.5 text-xs"
        >
          <a href="/" className="hover:text-brand transition-colors">
            Home
          </a>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span className="text-foreground font-medium">Privacy Policy</span>
        </nav>

        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-sm">
            Effective Date: December 2, 2026
          </p>
        </header>

        <div className="bg-card border-border mt-6 space-y-6 rounded-2xl border p-6 text-sm leading-7 shadow-xs sm:p-8">
          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              1. Local-First Image Processing (Zero Uploads)
            </h2>
            <p className="text-muted-foreground">
              Image Compressor is engineered to protect your privacy. All image
              selection, compression, format conversion, previewing, and ZIP
              packaging occur{" "}
              <strong className="text-foreground">
                100% locally on your device
              </strong>{" "}
              inside your web browser or native desktop/mobile application. We
              do not upload, transmit, inspect, copy, or store any of your image
              files on remote servers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              2. Information Stored Locally on Your Device
            </h2>
            <p className="text-muted-foreground">
              We store only your visual theme preference (Light, Dark, or
              System) in your browser&apos;s{" "}
              <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-xs">
                localStorage
              </code>{" "}
              under the key{" "}
              <code className="bg-muted text-foreground rounded px-1.5 py-0.5 font-mono text-xs">
                vite-ui-theme
              </code>
              . Temporary compressed image previews exist strictly in volatile
              browser memory via Object URLs and are automatically revoked when
              you reset, remove an image, or close the tab.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              3. Advertising, Cookies &amp; Google AdSense
            </h2>
            <p className="text-muted-foreground">
              To keep the web version of Image Compressor free for everyone, we
              may display advertisements served by third-party vendors,
              including{" "}
              <strong className="text-foreground">Google AdSense</strong>.
              Third-party vendors, including Google, use cookies to serve ads
              based on a user&apos;s prior visits to this website or other
              websites on the internet.
            </p>
            <p className="text-muted-foreground">
              Google&apos;s use of advertising cookies enables it and its
              partners to serve ads to you based on your visit to this site
              and/or other sites on the internet. You may opt out of
              personalized advertising at any time by visiting{" "}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-medium underline underline-offset-4"
              >
                Google Ads Settings
              </a>
              . Alternatively, you can opt out of a third-party vendor&apos;s
              use of cookies for personalized advertising by visiting{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-medium underline underline-offset-4"
              >
                www.aboutads.info
              </a>
              .
            </p>
            <p className="text-muted-foreground">
              For more information about how Google uses data when you visit
              partner sites, please review{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-medium underline underline-offset-4"
              >
                Google&apos;s Privacy &amp; Terms for Partner Sites
              </a>
              . Note that native desktop and Android builds packaged via Tauri
              do not load web advertising scripts.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              4. Server Hosting Logs
            </h2>
            <p className="text-muted-foreground">
              Standard static web hosting infrastructure may automatically
              collect minimal technical connection logs (such as IP address,
              browser user-agent, and request timestamp) strictly to deliver
              website files reliably and prevent abuse.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              5. Your Privacy Rights (GDPR &amp; CCPA/CPRA)
            </h2>
            <p className="text-muted-foreground">
              Because Image Compressor does not require account registration and
              does not collect or sell personal image data, we maintain no user
              profiles or databases containing your files. If you reside in the
              European Economic Area (EEA), the United Kingdom, or California,
              you have the right to control advertising cookie consent through
              your browser settings, consent prompts where applicable, or the
              opt-out links provided in Section 3.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              6. Children&apos;s Privacy
            </h2>
            <p className="text-muted-foreground">
              Image Compressor does not knowingly collect personally
              identifiable information from children under the age of 13.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold tracking-tight">
              7. Changes to This Privacy Policy &amp; Contact
            </h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy periodically to reflect
              improvements to the website or changes in legal requirements. The
              effective date at the top of this page indicates the most recent
              revision. If you have questions about this policy, please reach
              out through our{" "}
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

export default PrivacyPolicyPage;
