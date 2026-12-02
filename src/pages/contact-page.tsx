import PageLayout from "@/components/page-layout";
import {
  ArrowRight,
  BookOpen,
  Bug,
  ChevronRight,
  Mail,
  MessageSquare,
  ShieldAlert,
} from "lucide-react";

const SUPPORT_CHANNELS = [
  {
    icon: Bug,
    title: "Technical Support & Bug Reports",
    description:
      "Encountered an issue with a specific image format, quality setting, or browser? Email our support team with your browser details so we can investigate and resolve it quickly.",
    cta: "support@freeimagecompressor.space",
    href: "mailto:support@freeimagecompressor.space?subject=Bug%20Report%20-%20Free%20Image%20Compressor",
  },
  {
    icon: MessageSquare,
    title: "Feature Requests & Feedback",
    description:
      "Have an idea for a new format option, keyboard shortcut, or workflow improvement? We read every suggestion to make the optimizer faster and easier to use.",
    cta: "Send Feedback",
    href: "mailto:support@freeimagecompressor.space?subject=Feedback%20-%20Free%20Image%20Compressor",
  },
  {
    icon: ShieldAlert,
    title: "Privacy, Legal & Business Inquiries",
    description:
      "For questions regarding our Privacy Policy, Terms of Service, advertising compliance, or partnership inquiries, contact us directly via email.",
    cta: "Contact Privacy & Legal",
    href: "mailto:support@freeimagecompressor.space?subject=Privacy%20%2F%20Legal%20Inquiry",
  },
  {
    icon: BookOpen,
    title: "Self-Help Guides & FAQ",
    description:
      "Looking for recommended quality presets, Core Web Vitals advice, or answers about PNG transparency and WebP compatibility? Check our guide and FAQ first.",
    cta: "Browse Optimization Guide",
    href: "/guide.html",
  },
] as const;

const ContactPage = () => {
  return (
    <PageLayout activePage="contact">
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
            Contact &amp; Support
          </span>
        </nav>

        <header className="space-y-3">
          <span className="bg-brand/12 text-brand border-brand/25 inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
            Support &amp; Inquiries
          </span>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Contact &amp; Support
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            Need help with Free Image Compressor, want to report an issue, or
            have a privacy or business question? Reach our team directly at{" "}
            <a
              href="mailto:support@freeimagecompressor.space"
              className="text-brand font-medium underline underline-offset-4"
            >
              support@freeimagecompressor.space
            </a>{" "}
            or pick a topic below.
          </p>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {SUPPORT_CHANNELS.map(
            ({ icon: Icon, title, description, cta, href }) => {
              const isEmail = href.startsWith("mailto:");
              return (
                <section
                  key={title}
                  className="bg-card border-border flex flex-col justify-between rounded-2xl border p-5 shadow-xs"
                >
                  <div>
                    <div className="bg-muted border-border text-brand inline-flex size-10 items-center justify-center rounded-xl border">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-3.5 text-base font-semibold tracking-tight">
                      {title}
                    </h2>
                    <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                      {description}
                    </p>
                  </div>
                  <a
                    href={href}
                    className="text-brand mt-4 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
                  >
                    {isEmail && <Mail className="size-4" aria-hidden="true" />}
                    <span>{cta}</span>
                    {!isEmail && (
                      <ArrowRight className="size-4" aria-hidden="true" />
                    )}
                  </a>
                </section>
              );
            }
          )}
        </div>

        <section className="bg-card border-border mt-8 space-y-3 rounded-2xl border p-6 shadow-xs">
          <h2 className="text-lg font-bold tracking-tight">
            Helpful Details When Reporting a Bug
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Because all image compression runs locally on your device, we never
            have access to your files or browser logs. Including these details
            helps us resolve technical issues faster:
          </p>
          <ul className="text-muted-foreground list-disc space-y-1.5 pl-5 text-sm">
            <li>
              Device and browser version (for example, Chrome on Windows 11,
              Safari on macOS/iOS, or Firefox on Android).
            </li>
            <li>
              Image format and approximate file size (e.g., 8 MB PNG or 4 MB
              JPEG) plus the quality percentage and output format selected.
            </li>
            <li>
              Steps to reproduce the behavior and any error message displayed on
              screen.
            </li>
          </ul>
        </section>
      </article>
    </PageLayout>
  );
};

export default ContactPage;
