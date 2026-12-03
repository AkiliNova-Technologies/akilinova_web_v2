import type { Metadata } from "next";
import LegalHeroSection from "@/components/legal/LegalHeroSection";
import { LegalSidebar } from "@/components/legal/LegalSidebar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { 
  SITE_CONFIG, 
  generateBreadcrumbSchema, 
  injectJsonLd 
} from "@/lib/seo-utils";

// 1. Unified Static Server Metadata
export const metadata: Metadata = {
  title: `Subprocessors | ${SITE_CONFIG.name}`,
  description:
    `Authorized third-party subprocessors used by ${SITE_CONFIG.name} to deliver secure infrastructure, identity authentication, database management, file storage, and analytics services.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/subprocessors`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. Introduction",
    content: [
      `This Subprocessors page identifies third-party providers that AkiliNova Technologies may use to host, secure, process, store, transmit, monitor, or support customer data.`,
      `Subprocessors are used only where necessary to operate our websites, applications, dashboards, CMS tools, CRM systems, automation services, and connected integrations.`,
    ],
  },
  {
    title: "2. Current Subprocessors",
    content: [
      `AkiliNova may use infrastructure, authentication, database, storage, hosting, email, analytics, monitoring, and API providers to deliver its services.`,
      `The exact subprocessors used may depend on the product, client project, deployment setup, region, and integrations enabled by the customer.`,
    ],
  },
  {
    title: "3. Firebase",
    content: [
      `Firebase may be used for authentication, Google sign-in flows, identity verification, user session support, and related backend services.`,
      `Data categories may include user identifiers, email addresses, profile metadata, authentication logs, and provider metadata.`,
    ],
  },
  {
    title: "4. Supabase",
    content: [
      `Supabase may be used for databases, storage buckets, authentication support, row-level security, and backend application services.`,
      `Data categories may include account records, CMS data, CRM records, uploaded media assets, system metadata, and application records.`,
    ],
  },
  {
    title: "5. Google APIs",
    content: [
      `Google APIs may be used for Google OAuth, Google Sign-In, Google Calendar, Gmail, Google Drive, Google Meet, or other Google Workspace integrations where enabled by the user or organization.`,
      `Data categories may include Google profile data, email address, calendar events, message metadata, message content, attachments, and integration authorization data depending on approved scopes.`,
    ],
  },
  {
    title: "6. Vercel",
    content: [
      `Vercel may be used to host frontend applications, marketing websites, API routes, serverless functions, and deployment previews.`,
      `Data categories may include application traffic, IP addresses, request metadata, logs, and deployment information.`,
    ],
  },
  {
    title: "7. Railway",
    content: [
      `Railway may be used to host backend services, workers, APIs, databases, automation services, and application infrastructure.`,
      `Data categories may include API traffic, backend logs, environment configuration, database records, and service metadata.`,
    ],
  },
  {
    title: "8. Email and Communication Providers",
    content: [
      `AkiliNova may use email or communication providers for transactional emails, notifications, support communication, verification messages, and system alerts.`,
      `Data categories may include recipient email addresses, sender details, message metadata, delivery status, and message content where required for delivery.`,
    ],
  },
  {
    title: "9. Analytics and Monitoring Providers",
    content: [
      `AkiliNova may use analytics, logging, and monitoring providers to understand platform performance, diagnose errors, detect abuse, and improve reliability.`,
      `Data categories may include device information, browser data, IP addresses, event logs, error traces, performance metrics, and usage metadata.`,
    ],
  },
  {
    title: "10. Subprocessor Updates",
    content: [
      `AkiliNova may update this page when subprocessors are added, removed, replaced, or materially changed.`,
      `Where required by contract or applicable law, customers may be notified of material subprocessor changes through email, dashboard notice, or updated public documentation.`,
    ],
  },
  {
    title: "11. Contact",
    content: [
      `For questions about subprocessors or data processing, contact AkiliNova Technologies at privacy@akilinovatech.com.`,
      `Website: https://akilinovatech.com`,
    ],
  },
];

const subprocessors = [
  {
    provider: "Firebase",
    purpose: "Authentication and identity services",
    data: "User identifiers, email addresses, profile metadata, authentication logs",
  },
  {
    provider: "Supabase",
    purpose: "Database, storage, backend services",
    data: "CMS data, CRM records, media assets, account records, system metadata",
  },
  {
    provider: "Google APIs",
    purpose: "OAuth, Calendar, Gmail, Workspace integrations",
    data: "Google profile data, calendar data, Gmail data, approved integration data",
  },
  {
    provider: "Vercel",
    purpose: "Frontend hosting and deployments",
    data: "Request metadata, logs, application traffic, deployment data",
  },
  {
    provider: "Railway",
    purpose: "Backend hosting and service infrastructure",
    data: "API logs, backend records, service metadata, environment configuration",
  },
];

export default function SubprocessorsPage() {
  // 2. Structured Data Object (Type: AboutPage / DigitalDocument definition)
  const subprocessorsPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/subprocessors/#subprocessors-list`,
    name: `Authorized Subprocessors Framework | ${SITE_CONFIG.name}`,
    description: "Official legal catalog containing the infrastructure providers and downstream operational data processors utilized inside application environments.",
    url: `${SITE_CONFIG.url}/subprocessors`,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Subprocessor Directory",
      dateModified: new Date().toISOString().split('T')[0],
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      }
    }
  };

  // 3. Navigation Hierarchy Maps
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Subprocessors", url: `${SITE_CONFIG.url}/subprocessors` },
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Structural data tags compiled directly on the server thread */}
      {injectJsonLd(subprocessorsPageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Legal"
        title="Subprocessors"
        description="This page lists third-party providers AkiliNova Technologies may use to host, secure, process, store, monitor, and support customer data."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
          <LegalSidebar sections={sections} />

          <div className="max-w-4xl">
            {/* Real-time Subprocessor Mapping Matrix */}
            <div className="mb-14 overflow-hidden rounded-2xl border border-gray-200">
              <div className="border-b border-gray-200 bg-gray-50 px-5 py-4">
                <h2 className="text-lg font-bold text-gray-950">
                  Current Subprocessors
                </h2>
                <p className="mt-1 text-sm text-gray-600">
                  Providers that may support AkiliNova products and services.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-white text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-5 py-3 font-semibold">Provider</th>
                      <th className="px-5 py-3 font-semibold">Purpose</th>
                      <th className="px-5 py-3 font-semibold">
                        Data Categories
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200">
                    {subprocessors.map((item) => (
                      <tr key={item.provider} className="align-top">
                        <td className="px-5 py-4 w-30 font-semibold text-gray-950">
                          {item.provider}
                        </td>
                        <td className="px-5 py-4 text-gray-700">
                          {item.purpose}
                        </td>
                        <td className="px-5 py-4 text-gray-700">
                          {item.data}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Document Content Loops */}
            <div className="space-y-12">
              {sections.map((section) => {
                const id = section.title
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "");

                return (
                  <section key={section.title} id={id} className="scroll-mt-28">
                    <h2 className="mb-4 text-2xl font-bold tracking-tight text-gray-950">
                      {section.title}
                    </h2>

                    <div className="space-y-4 text-base leading-8 text-gray-700">
                      {section.content.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}