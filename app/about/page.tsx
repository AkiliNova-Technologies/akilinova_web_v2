import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHeroSection from "@/components/about/AboutHeroSection";
import MissionVisionSection from "@/components/about/MIssionVisionSection";
import CoreValuesSection from "@/components/about/CoreValuesSection";
// import LeadershipTeamSection from "@/components/about/LeadershipTeamSection";
// import JourneyTimelineSection from "@/components/about/JourneyTimelineSection";

import { 
  generatePageMetadata, 
  generateBreadcrumbSchema, 
  injectJsonLd, 
  SITE_CONFIG 
} from "@/lib/seo-utils";

// 1. Effortless, Uniform Page Metadata
export const metadata: Metadata = generatePageMetadata({
  title: "About Us - Leading Technology Partner in Africa",
  description: `Learn about ${SITE_CONFIG.name}, a leading technology company in Uganda providing custom software, AI solutions, and cloud services to businesses across Africa.`,
  canonical: `${SITE_CONFIG.url}/about`,
  ogImage: `${SITE_CONFIG.url}/og-about.jpg`,
  keywords: [
    "technology company Uganda",
    "Kampala software company",
    "African tech company",
    "our team",
    "company history",
    "mission and vision",
    "core values",
    "leadership team",
  ],
});

export default function AboutPage() {
  // 2. Specific AboutPage Schema (Keeping layout-level Organization separate/additive)
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@id": `${SITE_CONFIG.url}/#organization`, // Connects cleanly back to your Layout Organization
    },
  };

  // 3. Simple Breadcrumb schema using your utility
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "About", url: `${SITE_CONFIG.url}/about` },
  ]);

  return (
    <>
      {/* Structural Data Injection */}
      {injectJsonLd(aboutPageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <main>
        <AboutHeroSection />
        <MissionVisionSection />
        <CoreValuesSection />
        {/* <LeadershipTeamSection /> */}
        {/* <JourneyTimelineSection /> */}
      </main>
      <Footer />
    </>
  );
}