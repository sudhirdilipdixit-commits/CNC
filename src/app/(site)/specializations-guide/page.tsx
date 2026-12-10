import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/client";
import { specializationsPageQuery } from "@/sanity/lib/queries";
import SpecializationsGuidePageSections from "@/components/atlas/SpecializationsGuidePageSections";
import { DEFAULT_SPEC_CARDS } from "@/components/atlas/specializationsGuideDefaults";
import type { SpecializationsPageData } from "@/components/atlas/specializationsGuideTypes";

// Root layout's title template ("%s | CollegeNCourses") appends the brand —
// leave it off here so the final <title> isn't doubled.
const DEFAULT_TITLE = "MBA Specializations Guide 2026: Compare 12 Specializations, Salaries & Careers";
const DEFAULT_DESCRIPTION =
  "Compare 12 MBA specializations side by side: salary ranges, hiring demand, typical roles and who each one suits. Find your fit in 2 questions, or talk to a counsellor free.";

export async function generateMetadata(): Promise<Metadata> {
  const data = await sanityFetch<SpecializationsPageData | null>({
    query: specializationsPageQuery,
    revalidate: 60,
  }).catch(() => null);

  return {
    title: data?.seo?.title || DEFAULT_TITLE,
    description: data?.seo?.description || DEFAULT_DESCRIPTION,
    alternates: { canonical: "https://collegencourses.com/specializations-guide/" },
    openGraph: {
      url: "https://collegencourses.com/specializations-guide/",
      title: data?.seo?.title || "MBA Specializations Guide 2026: Find your direction",
      description: data?.seo?.description || DEFAULT_DESCRIPTION,
      images: data?.seo?.ogImageUrl ? [{ url: data.seo.ogImageUrl }] : undefined,
    },
  };
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://collegencourses.com/" },
    { "@type": "ListItem", position: 2, name: "Specializations Guide", item: "https://collegencourses.com/specializations-guide/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which MBA specialization has the highest salary?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At entry level, Business Analytics and IT & Systems usually pay the most, followed by Finance and Digital Marketing. Your past experience moves the number more than the specialization does.",
      },
    },
    {
      "@type": "Question",
      name: "Which specialization is best for freshers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Marketing, HR, Digital Marketing and Supply Chain have the most entry-level openings. Business Analytics also hires freshers who are comfortable with numbers and willing to learn tools like SQL and Python.",
      },
    },
    {
      "@type": "Question",
      name: "Can I change my specialization after admission?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most universities let you choose or change your specialization at the start of the second year. Some online programmes lock it at admission, so ask each university before you pay the fee.",
      },
    },
    {
      "@type": "Question",
      name: "What is a dual specialization MBA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You pick a major and a minor, for example Marketing with Business Analytics. It broadens your options, but recruiters still read your major first.",
      },
    },
    {
      "@type": "Question",
      name: "Are online MBA specializations valued as much as regular ones?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An online MBA from a UGC-DEB approved university is a valid degree, and the specialization is printed on the marksheet. Employers look more at your skills and experience than the mode of study.",
      },
    },
    {
      "@type": "Question",
      name: "Is a generalist MBA better than specializing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you already know your field, specialize: it sharpens your CV and interviews. If you are unsure, Marketing or a dual specialization keeps the most doors open.",
      },
    },
  ],
};

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "MBA Specializations 2026",
  description: "12 MBA specializations compared for Indian aspirants in 2026",
  numberOfItems: DEFAULT_SPEC_CARDS.length,
  itemListElement: DEFAULT_SPEC_CARDS.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: s.name,
    url: `https://collegencourses.com/specializations-guide/${s.routeSlug}/`,
  })),
};

export default async function SpecializationsGuidePage() {
  const data = await sanityFetch<SpecializationsPageData | null>({ query: specializationsPageQuery, revalidate: 60 });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <SpecializationsGuidePageSections data={data} />
    </>
  );
}
