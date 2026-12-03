import type { Metadata } from "next";

// Central Site Configuration
export const SITE_CONFIG = {
  name: "AkiliNova Technologies",
  shortName: "AkiliNova",
  defaultTitle: "AkiliNova Technologies | Web & Mobile App Development Company in Africa",
  titleTemplate: "%s | AkiliNova Technologies - Solutions",
  description:
    "AkiliNova Technologies is a leading web and mobile app development company in Africa. We build custom software, AI-powered systems, and cloud applications for startups and enterprises.",
  url: "https://akilinovatech.com",
  ogImage: "/og-image.png",
  twitterHandle: "@akilinovatech",
  twitterCreator: "@akilinova",
  email: "info@akilinovatechnologies.com",
  phone: "+256-789-874-647",
  address: "Kampala, Uganda",
  foundingYear: "2020",
  brandColor: "#FF6B00",
  tileColor: "#122A44",
};

// Rich, intent-driven global keywords
export const COMMON_KEYWORDS = [
  "AkiliNova Technologies", "AkiliNova Tech", "AkiliNova software company",
  "custom web development company", "mobile app development company",
  "enterprise software development", "AI software development services",
  "cloud application development", "business automation software",
  "software development company in Uganda", "web development company Kampala",
  "mobile app developers in Uganda", "African software development company",
  "East Africa technology partner", "Next.js development company",
  "React web development services", "Node.js backend development",
  "React Native mobile app developers", "cloud-native application development",
  "custom business software solutions", "startup MVP development Africa",
  "enterprise digital transformation Africa", "API development services Africa"
];

// 1. Add to your keyword arrays section
export const SERVICE_KEYWORDS = {
  web: ["web development", "custom websites", "Next.js development", "React applications", "SaaS platforms"],
  mobile: ["mobile app development", "iOS app developers", "Android apps", "Flutter framework", "React Native"],
  ai: ["artificial intelligence services", "machine learning development", "predictive analytics", "AI automation"],
  cloud: ["cloud computing", "DevOps engineers", "AWS cloud migration", "infrastructure automation", "Supabase cloud"],
};

// 2. Add to your schema builders section
interface ServiceSchemaProps {
  name: string;
  description: string;
  serviceType: string;
  areaServed?: string[];
}

export function generateServiceSchema({
  name,
  description,
  serviceType,
  areaServed = ["Africa", "Global"],
}: ServiceSchemaProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    areaServed: areaServed.map((area) => ({
      "@type": "AdministrativeArea",
      name: area,
    })),
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
  };
}

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/company/akilinova-technologies",
  twitter: "https://twitter.com/akilinovatech",
  github: "https://github.com/akilinovatech",
  facebook: "https://www.facebook.com/people/AkiliNova-Technologies/61577379476873/",
  instagram: "https://www.instagram.com/akilinova_technologies",
};

interface GenerateMetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
  noIndex?: boolean;
  canonical?: string;
}

/**
 * Generates type-safe Next.js Metadata objects with clean merge fallbacks.
 */
export function generatePageMetadata({
  title,
  description = SITE_CONFIG.description,
  keywords = [],
  ogImage = SITE_CONFIG.ogImage,
  noIndex = false,
  canonical,
}: GenerateMetadataProps = {}): Metadata {
  
  const targetTitle = title ? title : SITE_CONFIG.defaultTitle;

  return {
    title: title ? { absolute: `${title} | ${SITE_CONFIG.shortName}` } : { default: SITE_CONFIG.defaultTitle, template: SITE_CONFIG.titleTemplate },
    description,
    keywords: [...COMMON_KEYWORDS, ...keywords],
    authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.url }],
    creator: SITE_CONFIG.name,
    publisher: SITE_CONFIG.name,
    metadataBase: new URL(SITE_CONFIG.url),
    
    alternates: {
      canonical: canonical || "/",
    },

    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical || SITE_CONFIG.url,
      siteName: SITE_CONFIG.name,
      title: title ? `${title} | ${SITE_CONFIG.name}` : SITE_CONFIG.defaultTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title || SITE_CONFIG.name,
          type: "image/png",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      site: SITE_CONFIG.twitterHandle,
      creator: SITE_CONFIG.twitterCreator,
      title: title ? `${title} | ${SITE_CONFIG.name}` : SITE_CONFIG.defaultTitle,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title || SITE_CONFIG.name }],
    },

    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    icons: {
      icon: [{ url: "/Logo.png", sizes: "any" }],
      apple: [{ url: "/Logo.png", sizes: "180x180", type: "image/png" }],
      other: [
        {
          rel: "mask-icon",
          url: "/safari-pinned-tab.svg",
          color: SITE_CONFIG.brandColor,
        },
      ],
    },

    manifest: "/site.webmanifest",
    applicationName: SITE_CONFIG.name,
    
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: SITE_CONFIG.shortName,
    },

    formatDetection: {
      telephone: true,
      date: true,
      address: true,
      email: true,
    },

    category: "technology",

    other: {
      "contact:email": SITE_CONFIG.email,
      "contact:phone": SITE_CONFIG.phone,
      "contact:address": SITE_CONFIG.address,
      "geo.region": "UG",
      "geo.placename": "Kampala",
      rating: "general",
      language: "English",
    },
  };
}

// ==========================================
// JSON-LD SCHEMA BUILDERS
// ==========================================

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    alternateName: ["AkiliNova Tech", SITE_CONFIG.shortName],
    url: SITE_CONFIG.url,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_CONFIG.url}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: ["AkiliNova Tech", SITE_CONFIG.shortName, "AkiliNova Technology Solutions"],
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/Logo.png`,
    description: "Expert web development, mobile apps, AI solutions, and cloud services for African businesses",
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "UG",
      addressLocality: "Kampala",
      addressRegion: "Kampala County",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      email: SITE_CONFIG.email,
      availableLanguage: ["English", "Swahili"],
    },
    sameAs: Object.values(SOCIAL_LINKS),
    foundingDate: SITE_CONFIG.foundingYear,
    knowsAbout: [
      "Web Development",
      "Mobile App Development",
      "Artificial Intelligence",
      "Cloud Computing",
      "Digital Transformation",
    ],
  };
}

// Generate BreadcrumbList JSON-LD
export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Dynamic injection component helper
export function injectJsonLd(data: Record<string, unknown>) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}