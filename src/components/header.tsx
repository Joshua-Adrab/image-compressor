import { ThemeToggle } from "@/components/mode-toggle";
import { isTauriAndroid } from "@/lib/platform";
import { cn } from "@/lib/utils";

export type SitePage =
  | "home"
  | "compress-jpg"
  | "compress-png"
  | "png-to-webp"
  | "compress-webp"
  | "guide"
  | "about"
  | "contact"
  | "privacy"
  | "terms"
  | "not-found";

interface HeaderProps {
  activePage?: SitePage;
}

const NAV_LINKS: { page: SitePage; label: string; href: string }[] = [
  { page: "home", label: "Compressor", href: "/" },
  { page: "guide", label: "Guide", href: "/guide" },
  { page: "about", label: "About", href: "/about" },
  { page: "contact", label: "Contact", href: "/contact" },
];

const Header = ({ activePage = "home" }: HeaderProps) => {
  return (
    <header className="bg-card/90 border-border sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="mx-auto flex h-15 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          className="group flex shrink-0 items-center gap-2 focus-visible:outline-none"
          href="/"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-9 shrink-0 text-black transition-transform duration-200 group-hover:scale-105 dark:text-white"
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
          <span className="text-foreground text-base font-semibold tracking-tight sm:text-lg">
            Image Compressor
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isCurrent = activePage === link.page;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                    isCurrent
                      ? "bg-brand/12 text-brand font-semibold"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {!isTauriAndroid() && <ThemeToggle />}
        </div>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="border-border/70 flex items-center justify-center gap-1 border-t px-4 py-1.5 md:hidden"
      >
        {NAV_LINKS.map((link) => {
          const isCurrent = activePage === link.page;
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                isCurrent
                  ? "bg-brand/12 text-brand font-semibold"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {link.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
};

export default Header;
