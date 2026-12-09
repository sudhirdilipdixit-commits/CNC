export type ModeKey = "online" | "distance" | "exec";

export interface StudyMode {
  modeKey: ModeKey;
  name: string;
  code: string;
  href: string;
  order: number;
  feeMin: number;
  feeMax: number;
  feeNeedsVerification?: boolean;
  durationMinMonths: number;
  durationMaxMonths: number;
  campusText?: string;
  compareCampusText?: string;
  bestForShort?: string;
  bestForCompare?: string;
  approvalBody?: string;
  howYouLearnTitle?: string;
  howYouLearnDetail?: string;
  workWhileStudyingLabel?: string;
  workExperienceNeededLabel?: string;
  workExperienceNeededStatus?: "none" | "partial";
}

export interface ProgramsPageData {
  hero?: {
    headingPlain?: string;
    headingLined?: string;
    subheadline?: string;
    stats?: { text: string; needsVerification?: boolean }[];
  };
  studyModes?: StudyMode[];
  routes?: {
    heading?: string;
    subheading?: string;
    feeCaption?: string;
    feeCaptionNeedsVerification?: boolean;
  };
  costs?: {
    heading?: string;
    subheading?: string;
    sliderMin?: number;
    sliderMax?: number;
    sliderStep?: number;
    sliderDefault?: number;
    notes?: { label: string; body?: string; needsVerification?: boolean }[];
  };
  compare?: {
    heading?: string;
    subheading?: string;
    note?: string;
  };
  situations?: {
    heading?: string;
    items?: { prefix?: string; question: string; answer?: string; recommendedModeKeys?: ModeKey[] }[];
  };
  universities?: {
    heading?: string;
    cities?: {
      name: string;
      region?: string;
      x: number;
      y: number;
      side?: "l" | "r" | "t" | "b";
      universities?: { name: string; shortName?: string; modeKeys?: ModeKey[]; flag?: string }[];
    }[];
  };
  verify?: {
    heading?: string;
    body?: string;
    steps?: { title: string; body?: string }[];
    redFlags?: string[];
  };
  faq?: {
    heading?: string;
    items?: { _id: string; question: string; answer?: string }[];
  };
  finalCta?: {
    heading?: string;
    subheading?: string;
    ctaLabel?: string;
  };
  seo?: { title?: string; description?: string; ogImageUrl?: string };
}
