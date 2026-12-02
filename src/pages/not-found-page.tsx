import PageLayout from "@/components/page-layout";
import { FORMAT_TOOL_SUMMARIES } from "@/data/format-summaries";
import { ArrowRight, BookOpen, Home, ImageOff } from "lucide-react";

const NotFoundPage = () => {
  return (
    <PageLayout activePage="not-found">
      <section className="mx-auto max-w-3xl py-14 sm:py-20">
        <div className="bg-card border-border rounded-2xl border p-8 text-center shadow-xs sm:p-10">
          <div className="bg-muted border-border text-brand mx-auto inline-flex size-14 items-center justify-center rounded-2xl border">
            <ImageOff className="size-7" aria-hidden="true" />
          </div>

          <div className="mt-5">
            <span className="bg-muted text-foreground/85 border-border inline-block rounded-full border px-3 py-0.5 text-xs font-semibold">
              404 — Page Not Found
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            We couldn&apos;t find that page
          </h1>

          <p className="text-muted-foreground mx-auto mt-3 max-w-lg text-sm leading-relaxed sm:text-base">
            The link may be broken, or the page may have been moved or removed.
            Head back to the compressor or pick one of our format tools below.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/"
              className="bg-brand text-brand-foreground hover:bg-brand/90 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-xs transition-colors"
            >
              <Home className="size-4" aria-hidden="true" />
              Back to Image Compressor
            </a>
            <a
              href="/guide"
              className="border-border bg-background text-foreground hover:border-brand/50 inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors"
            >
              <BookOpen className="size-4" aria-hidden="true" />
              Optimization Guide
            </a>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-muted-foreground mb-3 text-center text-xs font-semibold tracking-wider uppercase">
            Popular Compression Tools
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {FORMAT_TOOL_SUMMARIES.map((tool) => (
              <a
                key={tool.key}
                href={tool.href}
                className="bg-card border-border hover:border-brand/50 group flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-semibold shadow-2xs transition-colors"
              >
                <span>{tool.shortName}</span>
                <ArrowRight
                  className="text-muted-foreground group-hover:text-brand size-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default NotFoundPage;
