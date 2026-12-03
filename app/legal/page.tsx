import type { Metadata } from "next";
import Link from "next/link";
import {
  Ban,
  Cookie,
  Database,
  FileText,
  LockKeyhole,
  Network,
  Scale,
  ShieldCheck,
} from "lucide-react";

import LegalHeroSection from "@/components/legal/LegalHeroSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  SITE_CONFIG, 
  generateBreadcrumbSchema, 
  injectJsonLd 
} from "@/lib/seo-utils";

// 1. Unified Static Server Metadata
export const metadata: Metadata = {
  title: `Legal Center | ${SITE_CONFIG.name}`,
  description:
    `Central directory for all ${SITE_CONFIG.name} legal policies, data privacy terms, service-level compliance guidelines, security practices, and subprocessor declarations.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/legal`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const legalPages = [
  {
    title: "Privacy Policy",
    description:
      "How we collect, use, store, protect, and manage personal information and Google API data.",
    href: "/privacy",
    icon: ShieldCheck,
  },
  {
    title: "Terms of Service",
    description:
      "The terms governing access to and use of AkiliNova websites, apps, dashboards, APIs, and services.",
    href: "/terms",
    icon: Scale,
  },
  {
    title: "Cookie Policy",
    description:
      "How we use cookies and similar technologies for sessions, security, preferences, and analytics.",
    href: "/cookies",
    icon: Cookie,
  },
  {
    title: "Data Processing Agreement",
    description:
      "How AkiliNova processes customer data on behalf of organizations, institutions, and businesses.",
    href: "/dpa",
    icon: Database,
  },
  {
    title: "Security Policy",
    description:
      "How we protect customer data, applications, infrastructure, user accounts, and integrations.",
    href: "/security",
    icon: LockKeyhole,
  },
  {
    title: "Acceptable Use Policy",
    description:
      "Rules for responsible use of AkiliNova platforms, APIs, dashboards, CMS tools, and CRM systems.",
    href: "/acceptable-use",
    icon: Ban,
  },
  {
    title: "Subprocessors",
    description:
      "Third-party providers that may help us host, process, secure, monitor, and support customer data.",
    href: "/subprocessors",
    icon: Network,
  },
];

export default function LegalCenterPage() {
  // 2. Structured Central Indexing Graph (Schema Collection)
  const legalHubSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_CONFIG.url}/legal/#legal-center`,
    name: `Legal & Compliance Directory | ${SITE_CONFIG.name}`,
    description: "Central clearinghouse mapping corporate compliance guidelines, operational policies, terms, and third-party infrastructure safeguards.",
    url: `${SITE_CONFIG.url}/legal`,
    mainEntity: {
      "@type": "ItemList",
      name: "Corporate Policy Index",
      numberOfItems: legalPages.length,
      itemListElement: legalPages.map((page, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "DigitalDocument",
          name: page.title,
          description: page.description,
          url: `${SITE_CONFIG.url}${page.href}`
        }
      }))
    }
  };

  // 3. Clear Traceable Navigation Tree Maps
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Legal Center", url: `${SITE_CONFIG.url}/legal` },
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Node structural layout injection scripts */}
      {injectJsonLd(legalHubSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Legal Center"
        title="Legal & Trust Center"
        description="Access AkiliNova Technologies policies, security practices, data processing terms, acceptable use rules, and third-party subprocessor information."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">
              Trust documentation
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
              Policies built for transparency
            </h2>

            <p className="mt-4 text-base leading-8 text-gray-600">
              These documents explain how AkiliNova Technologies handles data,
              secures systems, manages integrations, and defines responsible
              platform usage across our products and services.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {legalPages.map((page) => {
              const Icon = page.icon;

              return (
                <Link
                  key={page.href}
                  href={page.href}
                  className="group rounded-3xl border border-gray-200 bg-white p-6 transition-all hover:border-orange-200 hover:shadow-xs"
                >
                  <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-700 transition-colors group-hover:bg-orange-500 group-hover:text-white">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="text-lg font-bold text-gray-950">
                    {page.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {page.description}
                  </p>

                  <div className="mt-5 text-sm font-semibold text-orange-700">
                    View document →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}