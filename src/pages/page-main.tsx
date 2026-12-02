import "@/index.css";
import { StrictMode, type ReactElement } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

const pageKey = document.documentElement.dataset.page;

async function loadPage(): Promise<ReactElement> {
  switch (pageKey) {
    case "compress-jpg":
    case "compress-png":
    case "png-to-webp":
    case "compress-webp": {
      const { default: FormatLandingPage } = await import(
        "@/pages/format-landing-page"
      );
      return <FormatLandingPage pageKey={pageKey} />;
    }
    case "guide": {
      const { default: GuidePage } = await import("@/pages/guide-page");
      return <GuidePage />;
    }
    case "about": {
      const { default: AboutPage } = await import("@/pages/about-page");
      return <AboutPage />;
    }
    case "privacy": {
      const { default: PrivacyPolicyPage } = await import(
        "@/pages/privacy-policy-page"
      );
      return <PrivacyPolicyPage />;
    }
    case "terms": {
      const { default: TermsOfServicePage } = await import(
        "@/pages/terms-of-service-page"
      );
      return <TermsOfServicePage />;
    }
    case "contact": {
      const { default: ContactPage } = await import("@/pages/contact-page");
      return <ContactPage />;
    }
    case "not-found":
    default: {
      const { default: NotFoundPage } = await import("@/pages/not-found-page");
      return <NotFoundPage />;
    }
  }
}

void loadPage().then((element) => {
  const rootEl = document.getElementById("root")!;
  const tree = <StrictMode>{element}</StrictMode>;

  if (rootEl.hasChildNodes()) {
    hydrateRoot(rootEl, tree);
  } else {
    createRoot(rootEl).render(tree);
  }
});
