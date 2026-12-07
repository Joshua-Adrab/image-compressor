import Footer from "@/components/footer";
import Header, { type SitePage } from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { isTauri } from "@/lib/platform";
import { lazy, Suspense, useEffect, useState } from "react";

const LazyToaster = lazy(() =>
  import("@/components/ui/sonner").then((mod) => ({ default: mod.Toaster }))
);

interface PageLayoutProps {
  activePage: SitePage;
  children: React.ReactNode;
  showToaster?: boolean;
}

const PageLayout = ({
  activePage,
  children,
  showToaster = false,
}: PageLayoutProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    if (
      import.meta.env.PROD &&
      !isTauri() &&
      "serviceWorker" in navigator
    ) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore service worker registration errors in restricted contexts.
      });
    }
  }, []);

  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      <div className="relative flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="bg-brand text-brand-foreground sr-only fixed top-3 left-3 z-[60] rounded-lg px-3 py-2 text-xs font-semibold shadow-md focus:not-sr-only"
        >
          Skip to main content
        </a>

        <div
          aria-hidden="true"
          className="from-brand/8 via-success/4 pointer-events-none fixed inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_70%_55%_at_50%_-10%,var(--tw-gradient-from),var(--tw-gradient-via),transparent)]"
        />

        <Header activePage={activePage} />

        <main
          id="main-content"
          className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6"
        >
          {children}
        </main>

        <Footer />
        {showToaster && mounted && (
          <Suspense fallback={null}>
            <LazyToaster />
          </Suspense>
        )}
      </div>
    </ThemeProvider>
  );
};

export default PageLayout;
