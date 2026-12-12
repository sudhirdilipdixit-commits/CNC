import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/client";
import { eastZoneLandingPageQuery, eastZoneUniversityCardsQuery } from "@/sanity/lib/queries";
import EastZoneClient from "@/components/atlas/eastZone/EastZoneClient";
import type { EastZoneUniversity, FaqItem, TopTenEntry } from "@/components/atlas/eastZone/eastZoneLogic";

// Root layout's title template ("%s | CollegeNCourses") appends the brand —
// leave it off here so the final <title> isn't doubled.
const TITLE = "Top 10 Distance MBA Universities, East Zone 2026–27";
const DESCRIPTION =
  "Compare the Top 10 Distance & Online MBA universities for students in East India — fees, approvals and study mode, ranked for Kolkata, Bhubaneswar, Patna, Guwahati and beyond. Free counselling.";
const URL = "https://collegencourses.com/top-10-distance-mba-universities-east-zone/";

interface EastZoneLandingPageData {
  topTen?: TopTenEntry[];
  faqs?: FaqItem[];
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: URL },
    openGraph: {
      url: URL,
      title: TITLE,
      description: DESCRIPTION,
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://collegencourses.com/" },
    { "@type": "ListItem", position: 2, name: "Top 10 Distance MBA Universities, East Zone", item: URL },
  ],
};

export default async function EastZonePage() {
  const [pageData, universities] = await Promise.all([
    sanityFetch<EastZoneLandingPageData | null>({ query: eastZoneLandingPageQuery, revalidate: 300 }).catch(() => null),
    sanityFetch<EastZoneUniversity[] | null>({ query: eastZoneUniversityCardsQuery, revalidate: 300 }).catch(() => null),
  ]);

  const topTen = pageData?.topTen ?? [];
  const faqs = pageData?.faqs ?? [];
  const allUniversities = universities ?? [];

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
        name: "Top 10 Distance MBA Universities, East Zone 2026–27",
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
