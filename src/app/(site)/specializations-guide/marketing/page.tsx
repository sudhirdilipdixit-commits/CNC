import type { Metadata } from "next";
import MarketingGuideClient from "./MarketingGuideClient";

export const metadata: Metadata = {
  title: "MBA in Marketing 2026-27: Fees, Salary, Top 10 Universities & Fit Check | CollegeNCourses",
  description:
    "The honest guide to an MBA in Marketing: fees from ₹1.2 L to ₹25 L, salary bands by experience, curriculum, career paths and the top 10 Online, Distance and Executive programmes. Not paid, not sponsored.",
  alternates: {
    canonical: "https://collegencourses.com/specializations-guide/marketing/",
  },
  openGraph: {
    type: "article",
    title: "MBA in Marketing: the honest guide",
    description:
      "Fees, salaries, curriculum and the ten Marketing MBA programmes worth a look, with a 3-question fit check.",
    url: "https://collegencourses.com/specializations-guide/marketing/",
    images: [
      {
        url: "https://collegencourses.com/og/specializations-guide-marketing.webp",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MBA in Marketing: the honest guide",
    description:
      "Fees, salaries, curriculum and the ten Marketing MBA programmes worth a look, with a 3-question fit check.",
    images: ["https://collegencourses.com/og/specializations-guide-marketing.webp"],
  },
};

export default function MarketingGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline:
              "MBA in Marketing Management: The Honest 2025-26 Guide to Distance, Online & Executive Modes",
            description:
              "Fees ₹1.2 L to ₹25 L, salary bands, top 10 UGC-DEB approved programmes across Distance, Online & Executive modes.",
            datePublished: "2025-12-15T09:00:00+05:30",
            dateModified: "2025-12-15T09:00:00+05:30",
            author: {
              "@type": "Person",
              name: "CollegeNCourses Editorial Team",
              worksFor: { "@type": "Organization", name: "CollegeNCourses" },
            },
            publisher: {
              "@type": "EducationalOrganization",
              name: "CollegeNCourses",
              logo: { "@type": "ImageObject", url: "https://collegencourses.com/logo.png" },
            },
            mainEntityOfPage:
              "https://collegencourses.com/specializations-guide/marketing/",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://collegencourses.com/" },
              {
                "@type": "ListItem",
                position: 2,
                name: "Specializations Guide",
                item: "https://collegencourses.com/specializations-guide/",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "MBA in Marketing Management",
                item: "https://collegencourses.com/specializations-guide/marketing/",
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Is an Online MBA in Marketing valid in India?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes, if the university and the programme appear on the UGC-DEB approved list for the year you enrol. Approval is granted per programme and per academic year, so check the current list before you pay.",
                },
              },
              {
                "@type": "Question",
                name: "Should I choose Online, Distance or Executive?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Online for most working professionals, Distance if budget is the main constraint and you study well alone, Executive if you have 8+ years and want a reset with a strong network.",
                },
              },
              {
                "@type": "Question",
                name: "How much does a Marketing MBA cost in total?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "From about ₹1.2 lakh for a Distance programme to ₹25 lakh for a Tier-1 Executive MBA. Mainstream Online programmes cost ₹1.5–3.5 lakh.",
                },
              },
              {
                "@type": "Question",
                name: "What salary can I expect after it?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Medians in our data are ₹6.5 LPA for 0–2 years, ₹14 LPA for 3–7 years and ₹28 LPA for 8–15 years of experience.",
                },
              },
              {
                "@type": "Question",
                name: "Marketing MBA or Digital Marketing MBA?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Marketing is broader and keeps brand, product, research and sales leadership open. Digital Marketing is a narrower subset focused on channels and performance.",
                },
              },
            ],
          }),
        }}
      />
      <MarketingGuideClient />
    </>
  );
}
