import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServicesHeroSection from "@/components/services/ServicesHeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import WhyChooseUsSection from "@/components/services/WhyChooseUsSection";
import IndustriesWeServeSection from "@/components/services/IndustriesWeServeSection";

import {
  SITE_CONFIG,
  COMMON_KEYWORDS,
  SERVICE_KEYWORDS,
  generatePageMetadata,
  generateServiceSchema,
  generateBreadcrumbSchema,
  injectJsonLd,
} from "@/lib/seo-utils";

// 1. Fully Consolidated Page Metadata
export const metadata: Metadata = generatePageMetadata({
  title: "Software Development & AI Solutions for Businesses",
  description: `End-to-end software development, AI solutions, cloud systems, and emerging technologies designed to solve complex business challenges and scale operations across Africa.`,
  canonical: `${SITE_CONFIG.url}/services`,
  ogImage: `${SITE_CONFIG.url}/og-services.jpg`,
  keywords: [
    ...SERVICE_KEYWORDS.web,
    ...SERVICE_KEYWORDS.mobile,
    ...SERVICE_KEYWORDS.ai,
    ...SERVICE_KEYWORDS.cloud,
    "technology services",
    "software development services",
    "IT consulting",
    "digital solutions",
    "enterprise software",
    "custom development",
  ],
});

export default function ServicesPage() {
  // 2. Individual Service Specifications
  const webDevSchema = generateServiceSchema({
    name: "Web Development",
    description: "We build secure, scalable web applications and platforms tailored to business workflows, performance, and long-term growth.",
    serviceType: "Web Development",
  });

  const mobileDevSchema = generateServiceSchema({
    name: "Mobile App Development",
    description: "Native and cross-platform mobile applications for iOS and Android.",
    serviceType: "Mobile Application Development",
  });

  const aiSolutionsSchema = generateServiceSchema({
    name: "AI & Machine Learning Solutions",
    description: "Artificial intelligence, machine learning, and data analytics solutions.",
    serviceType: "Artificial Intelligence Services",
  });

  const cloudServicesSchema = generateServiceSchema({
    name: "Cloud Computing Services",
    description: "Cloud migration, infrastructure setup, and DevOps solutions.",
    serviceType: "Cloud Computing Services",
  });

  // 3. Compact Service Catalog Aggregate
  const serviceCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_CONFIG.name} Services`,
    description: "Complete range of technology services",
    itemListElement: [webDevSchema, mobileDevSchema, aiSolutionsSchema, cloudServicesSchema].map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: service,
    })),
  };

  // 4. Clean Breadcrumb Path
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Services", url: `${SITE_CONFIG.url}/services` },
  ]);

  return (
    <>
      {/* Structural Data Stream Injection */}
      {injectJsonLd(webDevSchema)}
      {injectJsonLd(mobileDevSchema)}
      {injectJsonLd(aiSolutionsSchema)}
      {injectJsonLd(cloudServicesSchema)}
      {injectJsonLd(serviceCatalogSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <main>
        <ServicesHeroSection />
        <ServicesSection showDevelopmentProcess={false} />
        <WhyChooseUsSection />
        <IndustriesWeServeSection />
      </main>
      <Footer />
    </>
  );
}