import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/client";
import { eastZoneLandingPageQuery, eastZoneUniversityCardsQuery } from "@/sanity/lib/queries";
import EastZoneClient from "@/components/atlas/eastZone/EastZoneClient";
import type { EastZoneUniversity, FaqItem, TopTenEntry } from "@/components/atlas/eastZone/eastZoneLogic";

// Root layout's title template ("%s | CollegeNCourses") appends the brand —
// leave it off here so the final <title> isn't doubled.
const DEFAULT_TITLE = "Top 10 Distance MBA Universities, East Zone 2026–27";
const DESCRIPTION =
  "Compare the Top 10 Distance & Online MBA universities for students in East India — fees, approvals and study mode, ranked for Kolkata, Bhubaneswar, Patna, Guwahati and beyond. Free counselling.";
// This page is always served at this fixed Next.js route regardless of the
// Sanity slug field — that field only drives the canonical/OG URL below.
const DEFAULT_SLUG = "top-10-distance-mba-universities-east-zone";
const SITE_URL = "https://collegencourses.com";

interface EastZoneLandingPageData {
  pageTitle?: string;
  slug?: string;
  topTen?: TopTenEntry[];
  faqs?: FaqItem[];
}

async function getEastZonePage(): Promise<EastZoneLandingPageData | null> {
  return sanityFetch<EastZoneLandingPageData | null>({ query: eastZoneLandingPageQuery, revalidate: 300 }).catch(
    () => null
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await getEastZonePage();
  const title = pageData?.pageTitle || DEFAULT_TITLE;
  const url = `${SITE_URL}/${pageData?.slug || DEFAULT_SLUG}/`;
  return {
    title,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      url,
      title,
      description: DESCRIPTION,
    },
  };
}

export default async function EastZonePage() {
  const [pageData, universities] = await Promise.all([
    getEastZonePage(),
    sanityFetch<EastZoneUniversity[] | null>({ query: eastZoneUniversityCardsQuery, revalidate: 300 }).catch(() => null),
  ]);

  const topTen = pageData?.topTen ?? [];
  const faqs = pageData?.faqs ?? [];
  const allUniversities = universities ?? [];
  const title = pageData?.pageTitle || DEFAULT_TITLE;
  const url = `${SITE_URL}/${pageData?.slug || DEFAULT_SLUG}/`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Top 10 Distance MBA Universities, East Zone", item: url },
    ],
  };

  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer ?? "" },
        })),
      }
    : null;

  const itemListSchema = topTen.length
    ? {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: title,
        numberOfItems: topTen.length,
        itemListElement: topTen.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: t.university?.universityName,
        })),
      }
    : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      {itemListSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      )}
      <EastZoneClient topTen={topTen} faqs={faqs} universities={allUniversities} />
    </>
  );
}
