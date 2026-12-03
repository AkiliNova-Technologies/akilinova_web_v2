import type { Metadata } from "next";
import LegalHeroSection from "@/components/legal/LegalHeroSection";
import { LegalSidebar } from "@/components/legal/LegalSidebar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { 
  SITE_CONFIG, 
  generateBreadcrumbSchema, 
  injectJsonLd 
} from "@/lib/seo-utils";

// 1. Consolidated Static Server Metadata
export const metadata: Metadata = {
  title: `Data Processing Agreement | ${SITE_CONFIG.name}`,
  description:
    `Data Processing Agreement (DPA) for ${SITE_CONFIG.name} services, covering data controller and processor roles, subprocessor usage, international transfers, and security compliance frameworks.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/dpa`,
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
      `This Data Processing Agreement explains how AkiliNova Technologies processes personal data on behalf of customers, organizations, institutions, and business clients that use our websites, applications, dashboards, CMS tools, CRM systems, automation services, and connected integrations.`,
      `This agreement applies where AkiliNova processes personal data as a service provider, processor, or technology vendor acting on behalf of a customer or organization.`,
    ],
  },
  {
    title: "2. Parties and Roles",
    content: [
      `The customer, organization, school, institution, or business using AkiliNova services is generally the data controller because it determines what data is collected, why it is collected, and how it is used.`,
      `AkiliNova Technologies generally acts as a data processor because it stores, hosts, secures, transmits, and processes data according to the customer’s instructions and platform configuration.`,
      `In limited cases, AkiliNova may act as an independent controller for its own business operations, such as billing, account administration, security monitoring, legal compliance, and service improvement.`,
    ],
  },
  {
    title: "3. Scope of Processing",
    content: [
      `AkiliNova may process account data, user profile data, CRM records, client contacts, CMS content, media files, calendar data, email metadata, business communications, activity logs, authentication records, technical logs, and integration data.`,
      `The exact data processed depends on the features enabled by the customer and the information entered, uploaded, connected, or authorized by users.`,
    ],
  },
  {
    title: "4. Purpose of Processing",
    content: [
      `AkiliNova processes data only to provide, maintain, secure, support, and improve its services.`,
      `Processing activities may include user authentication, dashboard access, CMS publishing, CRM management, media storage, calendar synchronization, email communication workflows, team permissions, notifications, analytics, backups, troubleshooting, and security monitoring.`,
    ],
  },
  {
    title: "5. Customer Instructions",
    content: [
      `AkiliNova will process customer data according to documented instructions provided through service agreements, platform settings, account configuration, user actions, API requests, and written customer instructions.`,
      `AkiliNova will not process customer data for unrelated purposes unless required by law or expressly authorized by the customer.`,
    ],
  },
  {
    title: "6. Google API and Third-Party Data",
    content: [
      `Where customers enable Google OAuth or Google API integrations, AkiliNova processes Google user data only within the permissions approved by the user or organization.`,
      `AkiliNova’s use, storage, and transfer of Google API data will comply with the Google API Services User Data Policy, including Limited Use requirements.`,
      `Google user data is not sold, used for advertising, used for unauthorized profiling, or used to train generalized artificial intelligence or machine learning models.`,
    ],
  },
  {
    title: "7. Confidentiality",
    content: [
      `AkiliNova restricts access to customer data to authorized personnel, contractors, or subprocessors who require access to provide, secure, or support the services.`,
      `Personnel with access to customer data are required to handle such data confidentially and only for authorized operational purposes.`,
    ],
  },
  {
    title: "8. Security Measures",
    content: [
      `AkiliNova implements reasonable technical and organizational safeguards designed to protect personal data against unauthorized access, loss, misuse, alteration, disclosure, or destruction.`,
      `These safeguards may include HTTPS/TLS encryption, secure authentication, role-based access controls, permission checks, server-side secret management, database access restrictions, activity logging, monitoring, backups, and secure cloud infrastructure.`,
    ],
  },
  {
    title: "9. Subprocessors",
    content: [
      `AkiliNova may use trusted third-party providers to host, store, authenticate, monitor, deliver, or support services.`,
      `Subprocessors may include cloud hosting providers, database providers, storage providers, authentication services, email services, analytics tools, monitoring tools, and infrastructure providers such as Firebase, Supabase, Vercel, Railway, and Google APIs.`,
      `AkiliNova remains responsible for selecting subprocessors that support reasonable security and data protection standards.`,
    ],
  },
  {
    title: "10. International Data Transfers",
    content: [
      `AkiliNova Technologies is based in Uganda, but customer data may be processed through globally distributed cloud infrastructure depending on the services used.`,
      `Where data is transferred or processed across borders, AkiliNova will rely on the safeguards provided by its infrastructure partners and applicable contractual, technical, and organizational protections.`,
    ],
  },
  {
    title: "11. Data Retention and Deletion",
    content: [
      `Customer data is retained only as long as necessary to provide services, maintain security, satisfy audit requirements, resolve disputes, comply with legal obligations, or follow documented customer instructions.`,
      `Upon account termination, deletion request, or disconnection of integrations, AkiliNova will delete or anonymize applicable customer data within a reasonable period, unless retention is required by law, security, backup integrity, or contractual obligation.`,
    ],
  },
  {
    title: "12. Data Subject Requests",
    content: [
      `Where applicable, customers are responsible for responding to requests from individuals whose data they control.`,
      `AkiliNova will provide reasonable assistance to customers in fulfilling requests for access, correction, deletion, export, or restriction of personal data where technically possible and legally required.`,
    ],
  },
  {
    title: "13. Security Incidents",
    content: [
      `If AkiliNova becomes aware of a confirmed security incident affecting customer personal data, we will take reasonable steps to investigate, contain, mitigate, and notify affected customers where required.`,
      `Customers are responsible for maintaining accurate contact information so that security or legal notices can be delivered effectively.`,
    ],
  },
  {
    title: "14. Audits and Compliance Support",
    content: [
      `AkiliNova may provide reasonable information about its security practices, subprocessors, and data handling procedures to support customer compliance obligations.`,
      `Audit support may be subject to confidentiality, security limitations, scheduling requirements, and separate commercial terms where extensive assistance is required.`,
    ],
  },
  {
    title: "15. Customer Responsibilities",
    content: [
      `Customers are responsible for ensuring that they have a lawful basis to collect and process data entered into AkiliNova systems.`,
      `Customers must configure roles, permissions, users, integrations, and access rights responsibly.`,
      `Customers must not upload illegal data, stolen information, unauthorized personal data, malware, or content that violates applicable law or AkiliNova policies.`,
    ],
  },
  {
    title: "16. Term and Termination",
    content: [
      `This Data Processing Agreement remains effective for as long as AkiliNova processes customer personal data on behalf of the customer.`,
      `Termination of the underlying service agreement will not affect obligations related to confidentiality, security, legal compliance, or lawful retention of necessary records.`,
    ],
  },
  {
    title: "17. Contact",
    content: [
      `For data processing, compliance, or enterprise privacy inquiries, contact AkiliNova Technologies at privacy@akilinovatech.com.`,
      `Website: https://akilinovatech.com`,
    ],
  },
];

export default function DataProcessingAgreementPage() {
  // 2. Structural DPA Metadata Object
  const dpaPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/dpa/#data-processing-agreement`,
    name: `Data Processing Agreement (DPA) | ${SITE_CONFIG.name}`,
    description: "Official data processor compliance parameters, multi-tenant execution roles, encryption layouts, and cross-border data transfer policies.",
    url: `${SITE_CONFIG.url}/dpa`,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Data Processing Agreement",
      dateModified: new Date().toISOString().split('T')[0],
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      }
    }
  };

  // 3. Clear Traceable Navigation Tree Maps
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Data Processing Agreement", url: `${SITE_CONFIG.url}/dpa` },
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Structural data script tags initialized on immediate execution loops */}
      {injectJsonLd(dpaPageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Legal"
        title="Data Processing Agreement"
        description="This agreement explains how AkiliNova Technologies processes customer data on behalf of organizations using our dashboards, CMS, CRM, automation tools, and connected integrations."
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