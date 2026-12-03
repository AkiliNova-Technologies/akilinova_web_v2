import type { Metadata } from "next";
import LegalHeroSection from "@/components/legal/LegalHeroSection";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LegalSidebar } from "@/components/legal/LegalSidebar";
import { 
  SITE_CONFIG, 
  generateBreadcrumbSchema, 
  injectJsonLd 
} from "@/lib/seo-utils";

// 1. Consolidated Static Server Metadata
export const metadata: Metadata = {
  title: `Terms of Service | ${SITE_CONFIG.name}`,
  description:
    `Terms governing access, accounts, compliance parameters, and software utilization rights across ${SITE_CONFIG.name} websites, applications, and core infrastructure panels.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/terms`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. Contractual Agreement",
    content: [
      `These Terms of Service constitute a legally binding agreement between you, or the business organization you represent, and AkiliNova Technologies governing your use of our websites, mobile applications, cloud portals, CMS dashboards, CRM tools, APIs, and connected automation software.`,
      `By creating an account, accessing our platform, interacting with our APIs, or using our services, you accept these Terms in full.`,
    ],
  },
  {
    title: "2. Scope of Services",
    content: [
      `AkiliNova Technologies provides digital business scaling products, software-as-a-service components, content distribution systems, media layout modules, business automation tools, and third-party data integrations.`,
      `We may update, improve, refactor, replace, suspend, or discontinue parts of our services as needed for security, reliability, product quality, or business operations.`,
    ],
  },
  {
    title: "3. Account Security and Maintenance",
    content: [
      `You must provide accurate registration information and maintain verified contact channels where required.`,
      `You are responsible for all activity performed under your account, active sessions, API keys, security tokens, and administrative access.`,
      `You must not share developer credentials, security keys, administrative accounts, or protected access points with unauthorized persons or organizations.`,
      `AkiliNova may suspend accounts that show signs of fraud, brute-force attempts, unauthorized access, suspicious activity, or API abuse.`,
    ],
  },
  {
    title: "4. Google OAuth and Integrations",
    content: [
      `Our applications may provide optional integrations through Google OAuth and related Google APIs.`,
      `When you connect a Google account, you authorize AkiliNova to perform API requests only within the permissions you approve.`,
      `You may disconnect Google integrations at any time through your AkiliNova settings or your Google Account security settings.`,
      `You agree to comply with Google’s applicable platform rules, API policies, and acceptable use requirements when using Google-connected features.`,
    ],
  },
  {
    title: "5. Acceptable Use",
    content: [
      `You agree not to exploit application vulnerabilities, reverse engineer protected software, scan system routes without written permission, bypass access controls, or interfere with platform security.`,
      `You must not use our content editors, upload systems, media storage, APIs, or dashboard tools to transmit malware, spam, illegal content, stolen assets, unauthorized personal data, or harmful code.`,
      `You must not use automation scripts, bots, or abnormal request patterns to overload databases, disrupt services, or exceed normal business usage.`,
    ],
  },
  {
    title: "6. Intellectual Property and Content",
    content: [
      `You retain ownership of your raw textual data, client databases, media assets, uploaded content, and strategic inputs processed through your dashboard instance.`,
      `You grant AkiliNova a limited operational license to host, transmit, render, process, and secure your content only as necessary to provide the services.`,
      `All AkiliNova-owned source code, UI systems, React components, Flutter components, database schemas, brand assets, product architecture, algorithms, workflows, documentation, and platform designs remain the property of AkiliNova Technologies.`,
    ],
  },
  {
    title: "7. Fees, Subscriptions, and Billing",
    content: [
      `Some AkiliNova services may operate under recurring subscriptions, one-time development fees, milestone payments, maintenance plans, or separate service agreements.`,
      `Fees are non-refundable unless a separate written agreement states otherwise.`,
      `Failure to pay outstanding invoices may result in read-only restrictions, suspension, or termination of access to affected services.`,
    ],
  },
  {
    title: "8. Third-Party Service Dependencies",
    content: [
      `AkiliNova products may depend on third-party services including Firebase, Supabase, Vercel, Railway, Google APIs, cloud storage providers, email providers, payment processors, and analytics systems.`,
      `AkiliNova is not responsible for outages, price changes, breaking API changes, vendor policy updates, or service interruptions caused by third-party providers.`,
    ],
  },
  {
    title: "9. Disclaimer of Warranties",
    content: [
      `Our services are provided on an “as is” and “as available” basis.`,
      `AkiliNova does not guarantee uninterrupted uptime, completely error-free operation, immediate bug resolution, permanent availability of third-party integrations, or that every feature will meet every business expectation.`,
    ],
  },
  {
    title: "10. Limitation of Liability",
    content: [
      `To the maximum extent permitted by law, AkiliNova Technologies will not be liable for indirect, consequential, punitive, incidental, or special damages.`,
      `This includes losses related to revenue, business interruption, cloud storage failures, data deletion, service downtime, integration failures, or delayed platform access.`,
    ],
  },
  {
    title: "11. Governing Law",
    content: [
      `These Terms are governed by the laws of the Republic of Uganda.`,
      `Any formal disputes arising from these Terms or use of AkiliNova services will fall under the jurisdiction of the courts of Uganda, unless a separate written agreement states otherwise.`,
    ],
  },
  {
    title: "12. Contact",
    content: [
      `For legal support, enterprise licensing, or terms-related inquiries, contact AkiliNova Technologies at legal@akilinova.com.`,
      `Website: https://akilinovatech.com`,
    ],
  },
];

export default function TermsOfServicePage() {
  // 2. Structured Licensing Agreement Entity Object
  const termsPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/terms/#terms-of-service`,
    name: `Terms of Service Agreement | ${SITE_CONFIG.name}`,
    description: "Official statutory licensing terms, liability criteria, usage thresholds, and operational rules establishing binding governance constraints.",
    url: `${SITE_CONFIG.url}/terms`,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Terms of Service",
      dateModified: new Date().toISOString().split('T')[0],
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      }
    }
  };

  // 3. Complete Traceable Navigation Tree Maps
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Terms of Service", url: `${SITE_CONFIG.url}/terms` },
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Native compilation node injections for immediate evaluation */}
      {injectJsonLd(termsPageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Legal"
        title="Terms of Service"
        description="These terms govern access to and use of AkiliNova Technologies websites, applications, dashboards, APIs, CMS, CRM tools, and connected digital services."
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