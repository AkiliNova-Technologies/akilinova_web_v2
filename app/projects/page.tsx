import type { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";
import { dummyProjects } from "@/data/Projects";
import { 
  SITE_CONFIG, 
  generatePageMetadata, 
  generateBreadcrumbSchema, 
  injectJsonLd 
} from "@/lib/seo-utils";

// 1. Centralized Server Metadata
export const metadata: Metadata = generatePageMetadata({
  title: "Our Projects - Portfolio of Successful Applications",
  description: `Explore ${SITE_CONFIG.name}'s portfolio of successful web applications, mobile apps, AI solutions, and cloud projects delivered across Africa.`,
  canonical: `${SITE_CONFIG.url}/projects`,
  ogImage: `${SITE_CONFIG.url}/og-projects.jpg`,
  keywords: [
    "portfolio",
    "case studies",
    "project showcase",
    "web applications portfolio",
    "mobile apps portfolio",
    "client work",
    "success stories",
  ],
});

export default function ProjectsPage() {
  // 2. Main Aggregated Collection Schema
  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_CONFIG.url}/projects/#portfolio`,
    name: `Our Projects Portfolio | ${SITE_CONFIG.name}`,
    description: "Showcase of successful web and mobile application projects",
    url: `${SITE_CONFIG.url}/projects`,
    mainEntity: {
      "@type": "ItemList",
      name: "Project Showcase List",
      itemListElement: dummyProjects.slice(0, 10).map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          url: `${SITE_CONFIG.url}/projects/${project.id}`,
        },
      })),
    },
  };

  // 3. Structural Breadcrumbs
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Projects", url: `${SITE_CONFIG.url}/projects` },
  ]);

  return (
    <>
      {/* Pre-rendered SEO Data Injection */}
      {injectJsonLd(portfolioSchema)}
      {injectJsonLd(breadcrumbData)}

      <ProjectsPageClient />
    </>
  );
}