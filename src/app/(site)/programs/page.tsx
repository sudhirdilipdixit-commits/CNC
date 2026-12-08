import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/client";
import { programsPageQuery, studyModesQuery } from "@/sanity/lib/queries";
import ProgramsPageSections from "@/components/atlas/ProgramsPageSections";
import { DEFAULT_STUDY_MODES } from "@/components/atlas/programsDefaults";
import type { ProgramsPageData, StudyMode } from "@/components/atlas/programsTypes";

// Root layout's title template ("%s | CollegeNCourses") appends the brand —
// leave it off here so the final <title> isn't doubled.
const DEFAULT_TITLE = "MBA Programs 2026-27: Compare Online, Distance & Executive MBA";
const DEFAULT_DESCRIPTION =
  "Compare Online, Distance and Executive MBA programs in India for 2026-27. Fees from ₹50,000, UGC-DEB approved private universities, side-by-side comparison and free guidance.";

export async function generateMetadata(): Promise<Metadata> {
  const data = await sanityFetch<ProgramsPageData | null>({
    query: programsPageQuery,
    revalidate: 60,
  }).catch(() => null);

  return {
    title: data?.seo?.title || DEFAULT_TITLE,
    description: data?.seo?.description || DEFAULT_DESCRIPTION,
    alternates: { canonical: "https://collegencourses.com/programs/" },
    openGraph: {
      url: "https://collegencourses.com/programs/",
      title: data?.seo?.title || "MBA Programs 2026-27: One MBA, three routes",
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
    { "@type": "ListItem", position: 2, name: "Programs", item: "https://collegencourses.com/programs/" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What's the difference between online, distance and executive MBA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "An online MBA has live virtual classes, online assessments and digital material, and usually runs 24 months. A distance MBA is mostly self-paced study material with exams at centres. An executive MBA is a shorter, more intensive programme (12 to 18 months) for people with several years of work experience.",
      },
    },
    {
      "@type": "Question",
      name: "Are MBAs from private universities recognised by employers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Degrees from UGC-recognised universities are valid for employment and further study, including online and distance degrees from programmes on the UGC-DEB list. Some government jobs and PSUs set their own rules.",
      },
    },
    {
      "@type": "Question",
      name: "What's the best programme for working professionals in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most working professionals an online MBA is the best balance of flexibility, cost and live teaching. With 3+ years' experience, compare executive MBAs. On a tight budget, consider a distance MBA.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to attend campus for an online or distance MBA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For an online MBA, no. For a distance MBA you usually only travel to an exam centre.",
      },
    },
    {
      "@type": "Question",
      name: "What is UGC-DEB approval and why does it matter?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "UGC-DEB approves online and distance programmes in India. Approval is given per programme and per academic year, so check the current list before you pay.",
      },
    },
    {
      "@type": "Question",
      name: "How much does an MBA cost at a private university in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Total fees range from about ₹50,000 for a distance MBA to around ₹15 lakh for an executive MBA. Online MBAs typically cost ₹1 to 6.5 lakh.",
      },
    },
  ],
};

export default async function ProgramsPage() {
  const [data, studyModesRaw] = await Promise.all([
    sanityFetch<ProgramsPageData | null>({ query: programsPageQuery, revalidate: 60 }),
    sanityFetch<StudyMode[]>({ query: studyModesQuery, revalidate: 60 }),
  ]);
  const studyModes = studyModesRaw?.length ? studyModesRaw : DEFAULT_STUDY_MODES;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ProgramsPageSections data={data} studyModes={studyModes} />
    </>
  );
}
