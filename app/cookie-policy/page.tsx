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


export const metadata: Metadata = {
  title: `Cookie Policy | ${SITE_CONFIG.name}`,
  description:
    `Cookie Policy for ${SITE_CONFIG.name} websites, applications, dashboards, and connected infrastructure services.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/cookies`,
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
      `This Cookie Policy explains how AkiliNova Technologies uses cookies and similar technologies across our websites, web applications, dashboards, CMS tools, CRM systems, and connected digital services.`,
      `Cookies help us operate secure sessions, remember user preferences, improve performance, and understand how our services are used.`,
    ],
  },
  {
    title: "2. What Are Cookies?",
    content: [
      `Cookies are small text files stored on your device when you visit a website or use a web application.`,
      `They allow websites and applications to recognize your browser, maintain secure sessions, remember settings, and improve user experience.`,
    ],
  },
  {
    title: "3. Types of Cookies We Use",
    content: [
      `Essential cookies are required for authentication, account security, dashboard access, session management, and protection against unauthorized access.`,
      `Preference cookies may remember settings such as theme, language, layout choices, or dashboard preferences.`,
      `Analytics cookies help us understand page visits, feature usage, performance issues, and user experience patterns.`,
      `Security cookies help detect suspicious activity, failed login attempts, abuse patterns, and unauthorized access attempts.`,
    ],
  },
  {
    title: "4. Authentication and Session Cookies",
    content: [
      `When users sign in to AkiliNova services, we may use secure cookies or similar session technologies to keep users authenticated and protect dashboard access.`,
      `These cookies may store session identifiers or token references, but sensitive secrets should be handled securely on the server side wherever possible.`,
    ],
  },
  {
    title: "5. Google and Third-Party Cookies",
    content: [
      `When you use Google Sign-In, Google OAuth, Firebase Authentication, analytics tools, embedded content, or third-party integrations, those providers may set their own cookies or similar technologies.`,
      `Third-party cookies are governed by the privacy and cookie policies of the respective providers, including Google, Firebase, Supabase, Vercel, Railway, and other infrastructure or analytics providers we may use.`,
    ],
  },
  {
    title: "6. How We Use Cookie Data",
    content: [
      `We use cookie-related data to authenticate users, protect accounts, remember preferences, improve website performance, analyze usage trends, troubleshoot errors, and secure our systems.`,
      `We do not use cookies to sell personal data or to create unauthorized advertising profiles from Google user data.`,
    ],
  },
  {
    title: "7. Cookie Control",
    content: [
      `You can control or delete cookies through your browser settings.`,
      `Blocking essential cookies may prevent login, dashboard access, authentication flows, admin sessions, Google OAuth connections, or other core platform features from working correctly.`,
    ],
  },
  {
    title: "8. Retention",
    content: [
      `Session cookies may expire when you close your browser or log out.`,
      `Persistent cookies may remain for a defined period to remember preferences, maintain security, or support analytics, unless deleted earlier by the user.`,
    ],
  },
  {
    title: "9. Updates to This Cookie Policy",
    content: [
      `We may update this Cookie Policy to reflect changes in our technology stack, legal requirements, security practices, or third-party integrations.`,
      `Material changes may be communicated through our website, dashboard, or other appropriate channels.`,
    ],
  },
  {
    title: "10. Contact",
    content: [
      `For cookie-related questions, contact AkiliNova Technologies at privacy@akilinovatech.com.`,
      `Website: https://akilinovatech.com`,
    ],
  },
];

export default function CookiePolicyPage() {
  // 2. Structural Documentation Entity Object
  const cookiePageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${SITE_CONFIG.url}/cookies/#about-cookies`,
    name: `Cookie Policy Document | ${SITE_CONFIG.name}`,
    description: "Technical configuration guidelines and usage frameworks regarding session identifiers, preference parameters, and infrastructure cookies.",
    url: `${SITE_CONFIG.url}/cookies`,
    mainEntity: {
      "@type": "DigitalDocument",
      name: "Cookie Policy",
      dateModified: new Date().toISOString().split('T')[0],
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      }
    }
  };

  // 3. Direct Navigation Hierarchy Maps
  const breadcrumbData = generateBreadcrumbSchema([
    { name: "Home", url: SITE_CONFIG.url },
    { name: "Cookie Policy", url: `${SITE_CONFIG.url}/cookies` },
  ]);

  return (
    <main className="min-h-screen bg-white">
      {/* Structural Data injected right on Initial Page Compilation */}
      {injectJsonLd(cookiePageSchema)}
      {injectJsonLd(breadcrumbData)}

      <Navbar />
      <LegalHeroSection
        badge="Legal"
        title="Cookie Policy"
        description="Learn how AkiliNova Technologies uses cookies and similar technologies to secure sessions, improve performance, remember preferences, and support our digital services."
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