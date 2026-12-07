import App from "@/App";
import { isToolPageKey } from "@/data/format-summaries";
import AboutPage from "@/pages/about-page";
import ContactPage from "@/pages/contact-page";
import FormatLandingPage from "@/pages/format-landing-page";
import GuidePage from "@/pages/guide-page";
import NotFoundPage from "@/pages/not-found-page";
import PrivacyPolicyPage from "@/pages/privacy-policy-page";
import TermsOfServicePage from "@/pages/terms-of-service-page";
import { StrictMode, type ReactElement } from "react";
import { renderToString } from "react-dom/server";

export function renderPageHtml(pageKey: string): string {
  let element: ReactElement;

  if (isToolPageKey(pageKey)) {
    element = <FormatLandingPage pageKey={pageKey} />;
  } else {
    switch (pageKey) {
      case "home":
        element = <App />;
        break;
      case "guide":
        element = <GuidePage />;
        break;
      case "about":
        element = <AboutPage />;
        break;
      case "privacy":
        element = <PrivacyPolicyPage />;
        break;
      case "terms":
        element = <TermsOfServicePage />;
        break;
      case "contact":
        element = <ContactPage />;
        break;
      case "not-found":
        element = <NotFoundPage />;
        break;
      default:
        throw new Error(`Unknown SSG page key: ${pageKey}`);
    }
  }

  return renderToString(<StrictMode>{element}</StrictMode>);
}
