import AdSlot from "@/components/ad-slot";
import CompressorWorkspace from "@/components/compressor-workspace";
import Intro from "@/components/intro";
import PageLayout from "@/components/page-layout";
import SeoContent from "@/components/seo-content";

function App() {
  return (
    <PageLayout activePage="home" showToaster>
      <Intro />
      <CompressorWorkspace />
      <AdSlot slot={import.meta.env.VITE_ADSENSE_SLOT_HOME_MID} />
      <SeoContent />
    </PageLayout>
  );
}

export default App;
