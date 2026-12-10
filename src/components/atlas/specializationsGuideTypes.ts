export type FamilyKey = "growth" | "money" | "data" | "ops" | "people";

export type SpecId =
  | "marketing"
  | "finance"
  | "hr"
  | "analytics"
  | "digital"
  | "operations"
  | "banking"
  | "it"
  | "scm"
  | "project"
  | "ib"
  | "retail";

export type SpecBadge = "none" | "mostChosen" | "highestPay" | "fastestGrowing";

export interface SpecCard {
  specId: SpecId;
  name: string;
  shortName?: string;
  family: FamilyKey;
  routeSlug: string;
  description: string;
  salaryMinLakh: number;
  salaryMaxLakh: number;
  salaryNeedsVerification?: boolean;
  demandPips: 1 | 2 | 3 | 4 | 5;
  demandScore: number;
  bestFor?: string;
  roles?: string[];
  badge?: SpecBadge;
  badgeNeedsVerification?: boolean;
}

export interface Quadrant {
  label: string;
  sub?: string;
}

export interface SpecializationsPageData {
  hero?: {
    eyebrow?: string;
    headingPlain?: string;
    headingLined?: string;
    subheadline?: string;
  };
  specializations?: SpecCard[];
  careerMap?: {
    heading?: string;
    subheading?: string;
    topLeft?: Quadrant;
    topRight?: Quadrant;
    bottomLeft?: Quadrant;
    bottomRight?: Quadrant;
    note?: string;
    noteNeedsVerification?: boolean;
  };
  fiveQuestions?: {
    heading?: string;
    subheading?: string;
    notes?: string[];
  };
  newTracks?: {
    chip?: string;
    heading?: string;
    subheading?: string;
    tracks?: {
      status?: string;
      title: string;
      description?: string;
      whereLabel?: string;
      whereItems?: string[];
      needsVerification?: boolean;
    }[];
    askHeading?: string;
    askBody?: string;
    askCtaLabel?: string;
  };
  faq?: {
    heading?: string;
    items?: { _id: string; question: string; answer?: string }[];
  };
  finalCta?: {
    heading?: string;
    body?: string;
    counsellorNote?: string;
    counsellorNoteNeedsVerification?: boolean;
    primaryCtaLabel?: string;
    secondaryCtaLabel?: string;
  };
  seo?: { title?: string; description?: string; ogImageUrl?: string };
}
