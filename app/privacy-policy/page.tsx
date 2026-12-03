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

// 1. Static Metadata Core Setup
export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_CONFIG.name}`,
  description:
    `Privacy Policy for ${SITE_CONFIG.name}, including how we collect, use, protect, and manage user data and Google API integration scopes safely.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/privacy`,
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
      `AkiliNova Technologies operates cross-platform digital products, mobile applications, web applications, admin dashboards, Content Management Systems, Customer Relationship Management tools, and cloud-based automation systems.`,
      `This Privacy Policy explains how we collect, use, store, protect, and share information when users access our platform, interact with our services, or use integrations with third-party services, including Google APIs via OAuth authentication.`,
      `By using AkiliNova services, you agree to the data collection and processing practices described in this Privacy Policy.`,
    ],
  },
  {
    title: "2. Information We Collect",
    content: [
      `We collect information required to provide secure, reliable, and optimized business management tools.`,
      `Account and profile information may include your full name, email address, profile picture, user role, permissions, organization details, authentication provider metadata, session state, and login timestamps.`,
      `When you authenticate with Google or connect Google Workspace services, we only access data allowed by the scopes you approve, such as your Google ID, verified email address, name, profile picture, Calendar data, or Gmail data where enabled.`,
      `We may also process CRM records, business leads, CMS content, blog posts, uploaded media assets, technical logs, IP addresses, device information, browser information, error logs, and API usage data.`,
    ],
  },
  {
    title: "3. How We Use Information",
    content: [
      `We use information to authenticate users, enforce role-based access, manage CMS content, update CRM records, process uploaded media, sync calendars and email communications when enabled, monitor system security, prevent abuse, and improve platform reliability.`,
      `We do not use your personal information for purposes unrelated to providing, securing, supporting, or improving AkiliNova services.`,
    ],
  },
  {
    title: "4. Google API Limited Use Compliance",
    content: [
      `AkiliNova Technologies’ use, storage, and transfer of information received from Google APIs will comply with the Google API Services User Data Policy, including Limited Use requirements.`,
      `We do not sell, rent, or lease Google user data. We do not use Google user data for advertising, behavioral targeting, unauthorized profiling, or training generalized AI or machine learning models.`,
      `Human access to Google user data is restricted and only occurs with explicit user permission for troubleshooting, for security purposes, or where legally required.`,
    ],
  },
  {
    title: "5. Google API Scopes and Purpose",
    content: [
      `Google profile and email scopes are used to create accounts, verify identity, and allow secure sign-in.`,
      `Google Calendar scopes, where enabled, are used to display, manage, or sync appointments and calendar events inside the AkiliNova dashboard.`,
      `Gmail scopes, where enabled, are used to fetch, display, organize, draft, or manage relevant business communications inside CRM workflows.`,
      `We only request the minimum scopes necessary for the user-facing feature being used.`,
    ],
  },
  {
    title: "6. Data Sharing and Third-Party Processors",
    content: [
      `We do not monetize user information. We may process data through trusted infrastructure providers only to operate the AkiliNova ecosystem.`,
      `These providers may include authentication services, backend platforms, hosting providers, cloud storage services, analytics tools, monitoring systems, and email services.`,
      `We may disclose information where required by valid legal process, court order, or applicable law.`,
    ],
  },
  {
    title: "7. Data Security",
    content: [
      `We use technical and organizational safeguards including HTTPS/TLS encryption, secure server-side secrets, role-based access control, permission checks, session validation, activity logs, and database access restrictions.`,
      `No digital system is completely risk-free, but we take reasonable steps to protect user accounts, business data, uploaded assets, and connected API data.`,
    ],
  },
  {
    title: "8. Data Retention and Deletion",
    content: [
      `We retain personal data only for as long as necessary to provide services, maintain security, support audits, comply with legal obligations, or resolve disputes.`,
      `If a user disconnects a Google integration or terminates an AkiliNova account, cached OAuth tokens and associated active records are scheduled for deletion within thirty working days, unless retention is legally required.`,
    ],
  },
  {
    title: "9. User Rights and Data Control",
    content: [
      `Users may request access, correction, export, restriction, or deletion of their personal data.`,
      `Users may revoke AkiliNova’s Google access at any time through their Google Account security settings.`,
      `Data requests may be sent to privacy@akilinova.com.`,
    ],
  },
  {
    title: "10. Children’s Privacy",
    content: [
      `AkiliNova services are designed for businesses, organizations, institutions, and authorized users. They are not intended for direct use by children under thirteen.`,
      `Where AkiliNova systems are used by schools or educational institutions, the institution is responsible for obtaining any required consent and ensuring lawful use of student-related information.`,
    ],
  },
  {
    title: "11. International Operations",
    content: [
      `AkiliNova Technologies is based in Uganda. Our services may use cloud infrastructure located in other countries.`,
      `By using our services, you acknowledge that information may be processed across secure cloud jurisdictions where our infrastructure providers operate.`,
    ],
  },
  {
    title: "12. Policy Updates",
    content: [
      `We may update this Privacy Policy to reflect changes in our platform, security practices, legal requirements, or Google API requirements.`,
      `Material updates may be communicated through the website, admin dashboard, or email notification.`,
    ],
  },
  {
    title: "13. Contact",
    content: [
      `For privacy questions, data requests, or compliance inquiries, contact AkiliNova Technologies at privacy@akilinovatech.com.`,
      `Website: https://akilinovatech.com`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  // 2. Structural Content Identification Schema (Great for Verification Checks)
  const legalPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/privacy/#about-legal`,
    name: `Privacy Policy Statement | ${SITE_CONFIG.name}`,
    description: "Official legal guidelines regarding data tracking mechanisms, usage boundaries, and Google API verification metrics.",
    url: `${SITE_CONFIG.url}/privacy`,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Privacy Policy",
      dateModified: new Date().toISOString().split('T')[0], // Tracks fresh document build stamps dynamically
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      }
    }
  };

  // 3. Sequential Layout Navigation Track
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Privacy Policy", url: `${SITE_CONFIG.url}/privacy` },
  ]);

  return (
    <main className="min-h-screen">
      {/* Stream pre-rendered data maps into first initial HTML payload paint */}
      {injectJsonLd(legalPageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Legal"
        title="Privacy Policy"
        description="Learn how AkiliNova Technologies collects, uses, stores, protects, and manages information across our websites, applications, dashboards, and Google API integrations."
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