import type { Metadata, Viewport } from "next";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { CookieConsentProvider } from "@/components/cookie-consent/CookieConsentContext";
import CookieConsentBanner from "@/components/cookie-consent/CookieConsentBanner";
import GtmLoader from "@/components/cookie-consent/GtmLoader";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const inter = Inter({
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Used by the Atlas-theme header/footer (src/components/atlas) now shared
// site-wide; see src/components/atlas/atlas-theme.css.
const bricolage = Bricolage_Grotesque({
  weight: ["200", "400", "500", "600", "700", "800"],
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#243048",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://collegencourses.com"),
  title: {
    default: "CollegeNCourses | Compare Online & Distance MBA Programmes in India 2026-27",
    template: "%s | CollegeNCourses",
  },
  description:
    "Compare Online MBA, Distance MBA, and Executive MBA programmes from 150+ UGC-DEB and AICTE approved universities. Honest counselling, transparent fees, no sales pressure.",
  openGraph: {
    siteName: "CollegeNCourses",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.sanity.io" />
        <link rel="dns-prefetch" href="https://cdn.sanity.io" />
        <link rel="alternate" type="application/rss+xml" title="CollegeNCourses Blog" href="https://collegencourses.com/feed.xml" />
      </head>
      <body className="has-mobile-bar">
        <CookieConsentProvider>
          {children}
          <CookieConsentBanner />
          <GtmLoader gtmId={GTM_ID} />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
