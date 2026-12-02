import App from "@/App";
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

  switch (pageKey) {
    case "home":
      element = <App />;
      break;
    case "compress-jpg":
    case "compress-png":
    case "png-to-webp":
    case "compress-webp":
      element = <FormatLandingPage pageKey={pageKey} />;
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

  return renderToString(<StrictMode>{element}</StrictMode>);
}
