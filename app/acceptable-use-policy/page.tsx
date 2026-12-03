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


export const metadata: Metadata = {
  title: `Acceptable Use Policy | ${SITE_CONFIG.name}`,
  description:
    `Acceptable Use Policy (AUP) defining terms, constraints, and prohibited activities for responsible utilization of ${SITE_CONFIG.name} products, dashboards, APIs, CMS, and CRM tools.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/acceptable-use`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. Purpose",
    content: [
      `This Acceptable Use Policy defines the rules for using AkiliNova Technologies websites, applications, dashboards, APIs, CMS tools, CRM systems, automation services, and connected integrations.`,
      `The purpose of this policy is to protect users, customer data, infrastructure, third-party services, and the integrity of AkiliNova platforms.`,
    ],
  },
  {
    title: "2. Authorized Use",
    content: [
      `You may use AkiliNova services only for lawful business, organizational, educational, administrative, operational, or content management purposes.`,
      `You must use the platform according to applicable laws, service agreements, documentation, account permissions, and these policies.`,
    ],
  },
  {
    title: "3. Prohibited Activities",
    content: [
      `You must not use AkiliNova services for illegal, harmful, abusive, fraudulent, deceptive, or unauthorized activities.`,
      `You must not attempt to access accounts, systems, databases, files, APIs, or data that you are not authorized to access.`,
      `You must not interfere with the availability, reliability, or security of AkiliNova services or third-party systems connected to them.`,
    ],
  },
  {
    title: "4. Security Violations",
    content: [
      `You must not probe, scan, test, exploit, bypass, or attack AkiliNova systems without prior written permission.`,
      `You must not attempt privilege escalation, credential theft, session hijacking, API abuse, brute-force login attempts, or unauthorized database access.`,
      `You must not reverse engineer protected application code, security controls, API structures, or private platform logic except where expressly permitted by law or written agreement.`,
    ],
  },
  {
    title: "5. Malware and Harmful Code",
    content: [
      `You must not upload, transmit, distribute, or store malware, viruses, worms, ransomware, spyware, trojans, exploit kits, or other harmful code through AkiliNova systems.`,
      `You must not use media upload tools, CMS editors, CRM message fields, APIs, or storage buckets to deliver malicious files or harmful scripts.`,
    ],
  },
  {
    title: "6. Spam, Abuse, and Deceptive Activity",
    content: [
      `You must not use AkiliNova systems to send spam, phishing messages, fraudulent communications, fake business inquiries, misleading content, or unauthorized bulk messages.`,
      `You must not impersonate another person, organization, client, employee, government body, or technology provider.`,
    ],
  },
  {
    title: "7. Content and Intellectual Property",
    content: [
      `You are responsible for the content you upload, publish, store, or transmit through AkiliNova services.`,
      `You must not upload stolen media, copyrighted materials without permission, illegal content, defamatory content, or content that violates third-party rights.`,
    ],
  },
  {
    title: "8. API and Automation Abuse",
    content: [
      `You must not use scripts, bots, automation tools, or abnormal request patterns to overload, scrape, disrupt, or misuse AkiliNova APIs or databases.`,
      `AkiliNova may rate-limit, restrict, suspend, or block accounts, tokens, IP addresses, integrations, or API keys involved in abusive usage patterns.`,
    ],
  },
  {
    title: "9. Google API and Third-Party Services",
    content: [
      `Where AkiliNova services connect to Google APIs or other third-party services, you must comply with the terms, policies, and acceptable use rules of those providers.`,
      `You must not use connected integrations to access, copy, export, transmit, or misuse third-party data without proper authorization.`,
    ],
  },
  {
    title: "10. Enforcement",
    content: [
      `AkiliNova may investigate suspected violations of this policy and take appropriate action.`,
      `Actions may include warnings, feature restrictions, rate limits, account suspension, data removal, API key revocation, integration disconnection, or termination of services.`,
      `Where required by law or necessary to protect users, AkiliNova may report unlawful activity to relevant authorities.`,
    ],
  },
  {
    title: "11. Reporting Abuse",
    content: [
      `If you believe someone is misusing AkiliNova services, please report the issue with relevant details, affected URLs, screenshots where appropriate, and your contact information.`,
      `Reports can be sent to abuse@akilinova.com.`,
    ],
  },
  {
    title: "12. Contact",
    content: [
      `For acceptable use questions or abuse reports, contact AkiliNova Technologies at abuse@akilinovatech.com.`,
      `Website: https://akilinovatech.com`,
    ],
  },
];

export default function AcceptableUsePolicyPage() {
  // 2. Structured AUP Entity Object
  const aupPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/acceptable-use/#acceptable-use`,
    name: `Acceptable Use Policy | ${SITE_CONFIG.name}`,
    description: "System parameters, security restriction vectors, API execution regulations, and zero-tolerance infrastructure abuse policies.",
    url: `${SITE_CONFIG.url}/acceptable-use`,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Acceptable Use Policy",
      dateModified: new Date().toISOString().split('T')[0],
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      }
    }
  };

  // 3. Clean Breadcrumb Path Navigation
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Acceptable Use Policy", url: `${SITE_CONFIG.url}/acceptable-use` },
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Node schema context script tag bindings */}
      {injectJsonLd(aupPageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Policy"
        title="Acceptable Use Policy"
        description="This policy explains the rules for responsible use of AkiliNova Technologies platforms, dashboards, APIs, CMS tools, CRM systems, and connected integrations."
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
          <LegalSidebar sections={sections} />

          <div className="max-w-4xl">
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