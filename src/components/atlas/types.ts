export type PersonaKey = "pro" | "grad" | "biz" | "unsure";

export interface HomepageAtlasData {
  hero?: {
    eyebrow?: string;
    steps?: string[];
    subheadline?: string;
    primaryCtaLabel?: string;
    secondaryCtaLabel?: string;
    whatsappText?: string;
    rating?: { value?: number; outOf?: number; needsVerification?: boolean };
    stats?: { text: string; needsVerification?: boolean }[];
  };
  paths?: {
    heading?: string;
    subheading?: string;
    cards?: { personaKey: PersonaKey; title?: string; body?: string; linkLabel?: string }[];
  };
  promise?: {
    heading?: string;
    body?: string;
    commitments?: string[];
    steps?: { title: string; body?: string }[];
  };
  programmes?: {
    heading?: string;
    subheading?: string;
    caption?: string;
    browseLinkLabel?: string;
    browseLinkUrl?: string;
    featuredCourses?: AtlasCourseCard[];
  };
  budget?: {
    heading?: string;
    subheading?: string;
    mainstreamLabel?: string;
    mainstreamMin?: number;
    mainstreamMax?: number;
    sliderMin?: number;
    sliderMax?: number;
    sliderStep?: number;
    specializations?: {
      _key: string;
      name: string;
      icon?: string;
      minFee?: number;
      maxFee?: number;
      linkHref?: string;
      isPlaceholder?: boolean;
    }[];
    note?: string;
  };
  aiCounsellor?: {
    hookText?: string;
    restText?: string;
    leadParagraph?: string;
    steps?: string[];
    ctaLabel?: string;
    noEmailText?: string;
    caption?: string;
  };
  testimonials?: {
    heading?: string;
    items?: AtlasTestimonial[];
  };
  whyUs?: {
    heading?: string;
    rows?: { _key: string; label: string; aggregatorValue?: string; ourValue?: string }[];
  };
  blog?: {
    heading?: string;
    subheading?: string;
    readAllLabel?: string;
    readAllUrl?: string;
    postCount?: number;
  };
  faq?: {
    heading?: string;
    introText?: string;
    items?: { _id: string; question: string; answer?: string }[];
  };
  finalCta?: {
    heading?: string;
    subheading?: string;
    ctaLabel?: string;
    counsellorNote?: string;
  };
  seo?: { title?: string; description?: string; ogImageUrl?: string };
}

export interface AtlasCourseCard {
  _id: string;
  courseName?: string;
  universityName?: string;
  duration?: string;
  fees?: string;
  eligibility?: string;
  badge?: string;
  universityLogoUrl?: string;
}

export interface AtlasTestimonial {
  _id: string;
  name: string;
  quote: string;
  role?: string;
  city?: string;
  programme?: string;
  cohortYear?: string;
  consentGiven?: boolean;
}

export interface AtlasBlogPost {
  _id: string;
  title: string;
  slug: { current: string };
  excerpt?: string;
  tag?: string;
  readTime?: string;
  publishedAt?: string;
  coverImageUrl?: string;
  coverImageAlt?: string;
}
