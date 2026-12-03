import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import StoreProvider from "./StoreProvider";
import { CookieConsent } from "@/components/cookie-consent";
import { GoogleAnalytics } from "@next/third-parties/google";
import { 
  generatePageMetadata, 
  generateOrganizationSchema, 
  generateWebsiteSchema, 
  injectJsonLd,
  SITE_CONFIG 
} from "@/lib/seo-utils";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  weight: ["400", "600", "700"],
  preload: true,
});

export const metadata: Metadata = generatePageMetadata();

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.brandColor,
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google Search Console Verification */}
        <meta
          name="google-site-verification"
          content="Qphz0wWnP-Nk7SL26MpKwfE49KJheIJValWqYhULeQI"
        />

        {/* Structured Data (JSON-LD) via utility helpers */}
        {injectJsonLd(generateOrganizationSchema())}
        {injectJsonLd(generateWebsiteSchema())}
      </head>
      <body className="antialiased">
        <StoreProvider>
          {children}
          <CookieConsent />
        </StoreProvider>

        {/* Global Analytics Engine */}
        <GoogleAnalytics gaId="G-T4EMZQCCPW" />
      </body>
    </html>
  );
}