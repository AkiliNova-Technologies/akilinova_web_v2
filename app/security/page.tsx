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
  title: `Security Policy | ${SITE_CONFIG.name}`,
  description:
    `Security Policy for ${SITE_CONFIG.name} covering infrastructure protocols, authorization mechanisms, data encryption standards, and responsible vulnerability disclosure frameworks.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/security`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const sections = [
  {
    title: "1. Security Overview",
    content: [
      `AkiliNova Technologies designs its websites, dashboards, CMS tools, CRM systems, automation software, and connected integrations with security as a core operational priority.`,
      `This Security Policy explains the technical and organizational safeguards we use to protect customer data, user accounts, infrastructure, and third-party API integrations.`,
    ],
  },
  {
    title: "2. Infrastructure Security",
    content: [
      `AkiliNova uses managed cloud infrastructure providers for hosting, databases, authentication, storage, and application deployment.`,
      `Infrastructure access is restricted to authorized personnel and protected through secure credentials, environment variables, and platform-level access controls.`,
    ],
  },
  {
    title: "3. Authentication and Access Control",
    content: [
      `We use secure authentication systems, including credential-based authentication, Firebase Authentication, Google OAuth, and role-based access control where applicable.`,
      `Access to admin dashboards, CRM tools, CMS features, media libraries, and API routes is restricted using roles, permissions, and authenticated sessions.`,
    ],
  },
  {
    title: "4. Data Encryption",
    content: [
      `AkiliNova uses HTTPS/TLS encryption for data transmitted between users, applications, APIs, and cloud services.`,
      `Sensitive secrets, private keys, OAuth credentials, and environment variables must be stored securely on the server side and must not be exposed in frontend code.`,
    ],
  },
  {
    title: "5. Application Security",
    content: [
      `We apply secure development practices to reduce risks such as unauthorized access, injection attacks, broken authentication, insecure file uploads, and privilege escalation.`,
      `Where applicable, backend APIs validate permissions, sanitize input, restrict access, and log sensitive administrative activity.`,
    ],
  },
  {
    title: "6. Google OAuth and API Security",
    content: [
      `When AkiliNova integrates with Google OAuth or Google APIs, access is limited to the scopes approved by the user or organization.`,
      `Google API data is used only for the user-facing feature that requires it and is not sold, used for advertising, or used to train generalized AI models.`,
    ],
  },
  {
    title: "7. Security Monitoring",
    content: [
      `We may monitor authentication activity, failed login attempts, API errors, suspicious access patterns, admin actions, and system logs to detect abuse or security incidents.`,
      `Activity logs may be used to support audits, troubleshooting, platform reliability, and incident investigations.`,
    ],
  },
  {
    title: "8. Vulnerability Management",
    content: [
      `AkiliNova reviews application behavior, dependencies, infrastructure settings, and reported issues to identify and reduce security risks.`,
      `Security patches, dependency updates, and configuration improvements may be applied as part of routine maintenance.`,
    ],
  },
  {
    title: "9. Incident Response",
    content: [
      `If we identify a confirmed security incident affecting customer data, we will take reasonable steps to investigate, contain, mitigate, and resolve the issue.`,
      `Where legally required or operationally appropriate, affected customers or administrators may be notified through email, dashboard notices, or direct communication.`,
    ],
  },
  {
    title: "10. Backups and Recovery",
    content: [
      `AkiliNova may rely on cloud provider backup, redundancy, and recovery systems to support service continuity.`,
      `Customers are encouraged to maintain their own critical exports or backups where business operations require additional retention or disaster recovery planning.`,
    ],
  },
  {
    title: "11. Employee and Contractor Access",
    content: [
      `Access to production systems, customer data, credentials, and infrastructure is limited to authorized AkiliNova personnel or trusted service providers who require access for operational purposes.`,
      `Personnel access may be revoked when no longer required.`,
    ],
  },
  {
    title: "12. Third-Party Security",
    content: [
      `AkiliNova uses third-party providers such as Firebase, Supabase, Vercel, Railway, Google APIs, and other infrastructure services to operate its platforms.`,
      `While we choose reputable providers, we are not responsible for security incidents, outages, or policy changes caused directly by third-party services.`,
    ],
  },
  {
    title: "13. Responsible Disclosure",
    content: [
      `If you discover a vulnerability in an AkiliNova system, please report it responsibly and avoid exploiting, disclosing, or accessing data beyond what is necessary to demonstrate the issue.`,
      `Reports should include the affected URL, steps to reproduce, potential impact, and your contact information.`,
    ],
  },
  {
    title: "14. Contact",
    content: [
      `For security reports or questions, contact AkiliNova Technologies at security@akilinovatech.com.`,
      `Website: https://akilinovatech.com`,
    ],
  },
];

export default function SecurityPolicyPage() {
  // 2. Structured Security Entity Object
  const securityPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/security/#security-policy`,
    name: `Security Policy Framework | ${SITE_CONFIG.name}`,
    description: "Official security guidelines and system defense infrastructure configurations for protecting application systems and data integrity.",
    url: `${SITE_CONFIG.url}/security`,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Security Policy",
      dateModified: new Date().toISOString().split('T')[0],
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      }
    }
  };

  // 3. Navigation Hierarchy Mapping
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Security Policy", url: `${SITE_CONFIG.url}/security` },
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Script injections execute immediately on server rendering */}
      {injectJsonLd(securityPageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Security"
        title="Security Policy"
        description="Learn how AkiliNova Technologies protects customer data, applications, infrastructure, user accounts, and connected integrations."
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