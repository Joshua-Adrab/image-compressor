import AdSlot from "@/components/ad-slot";
import CompressorWorkspace from "@/components/compressor-workspace";
import Intro from "@/components/intro";
import PageLayout from "@/components/page-layout";
import { FORMAT_PAGES, type FormatPageKey } from "@/data/format-pages";
import { TARGET_SIZE_TOOL_SUMMARIES } from "@/data/format-summaries";
import { ArrowRight, BookOpen, ChevronDown, ChevronRight } from "lucide-react";

interface FormatLandingPageProps {
  pageKey: FormatPageKey;
}

const FormatLandingPage = ({ pageKey }: FormatLandingPageProps) => {
  const config = FORMAT_PAGES[pageKey];
  const relatedTools = config.relatedKeys.map((key) => FORMAT_PAGES[key]);

  return (
    <PageLayout activePage={pageKey} showToaster>
      <nav
        aria-label="Breadcrumb"
        className="text-muted-foreground flex items-center justify-center gap-1.5 pt-6 text-xs"
      >
        <a href="/" className="hover:text-brand transition-colors">
          Home
        </a>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span className="text-foreground font-medium">{config.breadcrumb}</span>
      </nav>

      <Intro
        titleLead={config.titleLead}
        titleAccent={config.titleAccent}
        subtitle={config.subtitle}
      />

      <CompressorWorkspace
        initialQuality={config.initialQuality}
        initialFormat={config.initialFormat}
        initialTargetSizeKB={config.initialTargetSizeKB ?? null}
      />

      <AdSlot slot={import.meta.env.VITE_ADSENSE_SLOT_HOME_MID} />

      <div className="mt-14 space-y-12">
        <section className="bg-card border-border space-y-3 rounded-2xl border p-6 shadow-xs sm:p-8">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
            {config.overviewHeading}
          </h2>
          {config.overviewParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-muted-foreground text-sm leading-relaxed sm:text-base"
            >
              {paragraph}
            </p>
          ))}
        </section>

        <section aria-labelledby="benchmark-table-heading" className="space-y-4">
          <h2
            id="benchmark-table-heading"
            className="text-center text-xl font-bold tracking-tight sm:text-2xl"
          >
            {config.benchmarkHeading}
          </h2>
          <div className="bg-card border-border overflow-hidden rounded-2xl border shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">{config.benchmarkHeading}</caption>
                <thead>
                  <tr className="bg-muted/80 border-border border-b">
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Sample Scenario
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Original
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Optimized Output
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Result
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-border divide-y">
                  {config.benchmarks.map((row) => (
                    <tr key={row.scenario} className="hover:bg-muted/35">
                      <td className="px-4 py-3 font-medium">{row.scenario}</td>
                      <td className="text-muted-foreground px-4 py-3 font-mono whitespace-nowrap">
                        {row.originalSize}
                      </td>
                      <td className="px-4 py-3 font-mono font-semibold whitespace-nowrap">
                        {row.optimizedSize}
                      </td>
                      <td className="text-success px-4 py-3 font-mono font-semibold whitespace-nowrap">
                        {row.reduction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <figure className="bg-card border-border overflow-hidden rounded-2xl border p-2 shadow-xs">
            <img
              src="/images/compression-benchmark.png"
              alt="Typical local browser image compression file size savings across PNG screenshots, camera JPG photos, and 50 KB portal targets"
              width={1200}
              height={600}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-xl"
            />
            <figcaption className="text-muted-foreground px-2 pt-2 pb-1 text-center text-xs">
              Verified local HTML5 Canvas encoding savings with zero server
              uploads.
            </figcaption>
          </figure>
        </section>

        <section>
          <h2 className="mb-5 text-center text-xl font-bold tracking-tight sm:text-2xl">
            {config.tipsHeading}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {config.tips.map((tip) => (
              <div
                key={tip.title}
                className="bg-card border-border rounded-2xl border p-5 shadow-xs"
              >
                <h3 className="text-base font-semibold tracking-tight">
                  {tip.title}
                </h3>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  {tip.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="format-faq-heading">
          <h2
            id="format-faq-heading"
            className="mb-5 text-center text-xl font-bold tracking-tight sm:text-2xl"
          >
            {config.shortName} — Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {config.faqs.map((item) => (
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

        <section className="space-y-4">
          <h2 className="text-center text-lg font-bold tracking-tight">
            Related Local Image Tools &amp; Target Sizes
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {relatedTools.map((tool) => (
              <a
                key={tool.key}
                href={tool.href}
                className="bg-card border-border hover:border-brand/50 group flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold shadow-2xs transition-colors"
              >
                <span>{tool.shortName}</span>
                <ArrowRight
                  className="text-muted-foreground group-hover:text-brand size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
            <a
              href="/guide"
              className="bg-card border-border hover:border-brand/50 group flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold shadow-2xs transition-colors"
            >
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="text-brand size-4" aria-hidden="true" />
                Optimization Guide
              </span>
              <ArrowRight
                className="text-muted-foreground group-hover:text-brand size-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {TARGET_SIZE_TOOL_SUMMARIES.filter((t) => t.key !== pageKey).map(
              (tool) => (
                <a
                  key={tool.key}
                  href={tool.href}
                  className="bg-muted/70 border-border text-muted-foreground hover:border-brand/50 hover:text-foreground rounded-full border px-3 py-1 text-xs font-medium transition-colors"
                >
                  {tool.shortName}
                </a>
              )
            )}
          </div>
        </section>
      </div>
    </PageLayout>
  );
};

export default FormatLandingPage;
