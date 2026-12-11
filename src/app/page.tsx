// Redesign (Dec 2026). The previous homepage is kept in backup-v1-2026-12-11/ and its
// components are still in src/components (unused here).
import SiteHeader from "@/components/home/SiteHeader";
import HomeHero from "@/components/home/HomeHero";
import ServicesGrid from "@/components/home/ServicesGrid";
import SymptomPicker from "@/components/home/SymptomPicker";
import SystemLine from "@/components/home/SystemLine";
import WhyBand from "@/components/home/WhyBand";
import AreaReviews from "@/components/home/AreaReviews";
import Faq from "@/components/home/Faq";
import EstimateClose from "@/components/home/EstimateClose";
import SiteFooter from "@/components/home/SiteFooter";
import CallBar from "@/components/home/CallBar";
import SmoothAnchors from "@/components/SmoothAnchors";
import EmergencyStrip from "@/components/home/EmergencyStrip";
import BusinessSchema from "@/components/home/BusinessSchema";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <HomeHero />
        <EmergencyStrip />
        <ServicesGrid />
        <SymptomPicker />
        <SystemLine />
        <WhyBand />
        <AreaReviews />
        <Faq />
        <EstimateClose />
      </main>
      <SiteFooter />
      <CallBar />
      <SmoothAnchors />
      <BusinessSchema />
    </>
  );
}
