import { groq } from "next-sanity";

export const homepageQuery = groq`*[_type == "homepage"][0]{
  sections[] {
    _type,
    _key,
    eyebrow, headline, subheadline, primaryCTA, secondaryCTA, trustStrip,
    heading, body, pillars,
    subheading, ctaText,
    caption,
    browseLinkLabel, browseLinkUrl,
    "posts": posts[]->{_id, title, slug, excerpt, tag, readTime, publishedAt, "coverImageUrl": coverImage.asset->url},
    "faqs": faqs[]{"_id": _key, question, answer},
    "featuredCourses": featuredCourses[]->{
      "_id": _id,
      courseName, universityName, mode, duration, fees, eligibility, badge,
      "universityLogoUrl": universityLogo.asset->url
    },
    "rows": rows[]{label, aggregatorValue, ourValue},
    "steps": steps[]{title, body},
    "badges": badges[]{icon, label},
    "cards": cards[]{title, body, linkLabel},
  },
  seo
}`;

export const homepageAtlasQuery = groq`*[_type == "homepageAtlas"][0]{
  hero,
  paths,
  promise,
  programmes {
    heading, subheading, caption, browseLinkLabel, browseLinkUrl,
    "featuredCourses": featuredCourses[]->{
      _id, courseName, universityName, duration, fees, eligibility, badge,
      "universityLogoUrl": universityLogo.asset->url
    }
  },
  budget,
  aiCounsellor,
  testimonials {
    heading,
    "items": items[]->{
      _id, name, quote, role, city, programme, cohortYear, consentGiven
    }
  },
  whyUs,
  blog,
  faq {
    heading, introText,
    "items": items[]->{_id, question, answer}
  },
  finalCta,
  seo { title, description, "ogImageUrl": ogImage.asset->url }
}`;

// Latest N blog posts for the Atlas homepage's blog section — always the
// most recently published, never curated.
export const latestBlogPostsQuery = groq`*[_type == "blog"] | order(publishedAt desc)[0...$count]{
  _id, title, slug, excerpt, tag, readTime, publishedAt,
  "coverImageUrl": coverImage.asset->url,
  "coverImageAlt": coverImage.alt
}`;

export const blogListQuery = groq`*[_type == "blog"] | order(publishedAt desc){
  _id, title, slug, excerpt, coverImage, tag, readTime, publishedAt, updatedAt, author
}`;

export const blogBySlugQuery = groq`*[_type == "blog" && slug.current == $slug][0]{
  _id, title, slug, excerpt,
  coverImage{ asset, alt },
  tag, readTime, publishedAt, author,
  updatedAt, focusKeyword, keywords, noIndex, faqs, wordCount,
  contentType, about, mentions, howToSteps,
  "category": category->{ _id, name, "slug": slug.current },
  "authorData": authorRef->{ name, "slug": slug.current, jobTitle, linkedIn, twitter },
  body, seo
}`;

export const relatedBlogPostsQuery = groq`*[_type == "blog" && slug.current != $slug] | order(publishedAt desc)[0...3]{
  _id, title, slug, excerpt, coverImage, tag, readTime, publishedAt
}`;

export const allBlogSlugsQuery = groq`*[_type == "blog"]{ "slug": slug.current }`;

export const allBlogPostsForSitemapQuery = groq`*[_type == "blog"]{
  "slug": slug.current,
  publishedAt,
  updatedAt,
  "coverImageUrl": coverImage.asset->url
}`;

// ── Author queries ────────────────────────────────────────────────────────────

export const allAuthorSlugsQuery = groq`*[_type == "author"]{ "slug": slug.current }`;

export const authorBySlugQuery = groq`*[_type == "author" && slug.current == $slug][0]{
  _id, name, slug, jobTitle, qualifications, bio, avatar, linkedIn, twitter
}`;

export const blogsByAuthorRefQuery = groq`*[_type == "blog" && authorRef._ref == $authorId] | order(publishedAt desc){
  _id, title, slug, excerpt, coverImage, tag, readTime, publishedAt, author
}`;

// ── Category queries ──────────────────────────────────────────────────────────

export const allCategorySlugsQuery = groq`*[_type == "blogCategory"]{ "slug": slug.current }`;

export const categoryBySlugQuery = groq`*[_type == "blogCategory" && slug.current == $slug][0]{
  _id, name, slug, description, coverImage
}`;

export const blogsByCategoryQuery = groq`*[_type == "blog" && category._ref == $categoryId] | order(publishedAt desc){
  _id, title, slug, excerpt, coverImage, tag, readTime, publishedAt, author
}`;

export const relatedBlogPostsByCategoryQuery = groq`*[_type == "blog" && slug.current != $slug && category._ref == $categoryId] | order(publishedAt desc)[0...3]{
  _id, title, slug, coverImage, tag, readTime, publishedAt
}`;

export const specializationsPageQuery = groq`*[_type == "specializationsPage"][0]{
  hero,
  "specializations": specializations[]{
    specId, name, shortName, family, routeSlug, description,
    salaryMinLakh, salaryMaxLakh, salaryNeedsVerification,
    demandPips, demandScore, bestFor, roles,
    badge, badgeNeedsVerification,
  },
  careerMap,
  fiveQuestions,
  newTracks,
  faq {
    heading,
    "items": items[]->{_id, question, answer}
  },
  finalCta,
  seo { title, description, "ogImageUrl": ogImage.asset->url }
}`;

export const allSpecializationDetailSlugsQuery = groq`*[_type == "specializationDetail"]{ "slug": slug.current }`;

export const specializationDetailQuery = groq`*[_type == "specializationDetail" && slug.current == $slug][0]{
  title, slug,
  hero {
    eyebrow, heading, lede,
    heroStats[]{ icon, value, label },
    softCta { text, buttonLabel }
  },
  overview {
    eyebrow, heading, body,
    skills[]{ name, isNew },
    infoCard { title, body }
  },
  careerOutcomes {
    eyebrow, heading, sourceNote,
    careers[]{ icon, role, industries, salaryRange }
  },
  editorialCta { text, linkLabel, linkHref },
  universities {
    eyebrow, heading, seeAllLabel, seeAllHref,
    items[]{ rank, name, programme, accreditations, fee, detailsHref }
  },
  faqs[]{ "_id": _key, question, answer },
  faqsHeading,
  ctaBand { heading, body, primaryCtaLabel, secondaryCtaLabel, secondaryCtaHref },
  seo { title, description, noIndex }
}`;

const UNIVERSITY_CARD_PROJECTION = `
  _id, universityName, duration, approvedBy, fees, eligibility, badge, isFeatured,
  studyMode, feeAmount, popularityOrder, isEastZone, eastZoneCity,
  "universityLogoUrl": universityLogo.asset->url,
  "universityLogoAlt": universityLogo.alt
`;

export const eastZoneLandingPageQuery = groq`*[_type == "eastZoneLandingPage"][0]{
  topTen[]{
    _key, why,
    "university": university->{${UNIVERSITY_CARD_PROJECTION}}
  },
  faqs[]->{_id, question, answer}
}`;

// Scoped to the ~30 universities curated for the East Zone campaign page
// (identified by having a popularityOrder set), not all universityCard docs site-wide.
export const eastZoneUniversityCardsQuery = groq`*[_type == "universityCard" && defined(popularityOrder)] | order(popularityOrder asc){
  ${UNIVERSITY_CARD_PROJECTION}
}`;

export const allLandingPageSlugsQuery = groq`*[_type == "landingPage"]{ "slug": slug.current }`;

export const allResourceDetailSlugsQuery = groq`*[_type == "resourceDetail"]{ "slug": slug.current }`;

export const resourceDetailQuery = groq`*[_type == "resourceDetail" && slug.current == $slug][0]{
  _id,
  eyebrow,
  headline,
  lede,
  downloadCount,
  ratingText,
  checklistItems,
  freshnessNote,
  testimonials[]{ quote, attribution },
  formTitle,
  formSubtitle,
  formFooterNote,
  pageCount,
  lastUpdated,
  pdfName,
  pdfDownloadUrl,
  afterSteps[]{ stepLabel, title, body },
  seo{ title, description },
}`;

export const resourcesPageQuery = groq`*[_type == "resourceItem"] | order(isFeatured desc, order asc){
  _id,
  title,
  titleHighlight,
  coverType,
  category,
  lastUpdated,
  pageCount,
  isInteractiveTool,
  isFeatured,
  downloadCount,
  checklistItems,
  href,
  order,
}`;

export const aiCounsellorSuggestionsQuery = groq`*[_type == "aiCounsellorSuggestion"] | order(isFeatured desc, order asc){
  _id,
  courseName,
  universityName,
  mode,
  duration,
  fees,
  feeBand,
  nextBatch,
  accreditations,
  specializations,
  targetProfiles,
  studyHours,
  careerGoals,
}`;

export const landingPageQuery = groq`*[_type == "landingPage" && slug.current == $slug][0]{
  title, campaign, pageType,
  showFullHeader, showFooter, hideSidebar, urgencyBanner, cardLoadMode,
  hero { eyebrow, headline, subheadline, primaryCtaLabel, secondaryCtaLabel, secondaryCtaHref },
  filterConfig { showDuration },
  contentBlock { heading, body, textAlign },
  sidebarForm { show, heading, subheading },
  trustPoints,
  "courseItems": courseItems[]->{
    "_id": _id,
    courseName, universityName,
    "universityLogoUrl": universityLogo.asset->url,
    "universityLogoAlt": universityLogo.alt,
    "universityLogoTitle": universityLogo.title,
    duration, fees, eligibility, badge, isFeatured,
  },
  "universityItems": universityItems[]->{
    "_id": _id,
    universityName,
    "universityLogoUrl": universityLogo.asset->url,
    "universityLogoAlt": universityLogo.alt,
    "universityLogoTitle": universityLogo.title,
    duration, approvedBy, fees, eligibility, badge, isFeatured,
  },
  "faqs": faqs[]{
    "_id": select(_type == "reference" => @->_id, _key),
    "question": select(_type == "reference" => @->question, question),
    "answer": select(_type == "reference" => @->answer, answer),
  },
  "iconStrip": iconStrip { "items": items[] { "iconUrl": icon.asset->url, label } },
  placementStats { eyebrow, heading, description, "stats": stats[] { value, label } },
  howWeHelp { heading, subheading, leftPoints, rightPoints, ctaLabel },
  ctaBand { headline, body, ctaLabel },
  seo { title, description, noIndex },
}`;

// ── Programs page (/programs/) ─────────────────────────────────────────────

export const programsPageQuery = groq`*[_type == "programsPage"][0]{
  hero,
  "studyModes": studyModes[] | order(order asc){
    modeKey, name, code, href, order,
    feeMin, feeMax, feeNeedsVerification,
    durationMinMonths, durationMaxMonths,
    campusText, compareCampusText,
    bestForShort, bestForCompare,
    approvalBody,
    howYouLearnTitle, howYouLearnDetail,
    workWhileStudyingLabel,
    workExperienceNeededLabel, workExperienceNeededStatus,
  },
  routes,
  costs {
    heading, subheading, sliderMin, sliderMax, sliderStep, sliderDefault,
    "notes": notes[]{ label, body, needsVerification }
  },
  compare,
  situations {
    heading,
    "items": items[]{ prefix, question, answer, recommendedModeKeys }
  },
  universities {
    heading,
    "cities": cities[]{
      name, region, x, y, side,
      "universities": universities[]{ name, shortName, modeKeys, flag }
    }
  },
  verify {
    heading, body,
    "steps": steps[]{ title, body },
    redFlags
  },
  faq {
    heading,
    "items": items[]->{_id, question, answer}
  },
  finalCta,
  seo { title, description, "ogImageUrl": ogImage.asset->url }
}`;

export const allLandingPagesSlugsQuery = groq`*[_type == "landingPages"]{ "slug": slug.current }`;

export const allLandingPagesForSitemapQuery = groq`*[_type == "landingPages" && seo.noIndex != true]{
  "slug": slug.current,
  "dateModified": seo.dateModified,
}`;

export const landingPagesQuery = groq`*[_type == "landingPages" && slug.current == $slug][0]{
  title, pageType,
  showFullHeader, showFooter,
  urgencyBanner { show, text },
  scrollingNotification { show, text, speed },
  hero {
    show, eyebrow, headline, calloutText, description, updatedLabel,
    reviewerName, reviewerRole, approverName, approverRole,
    primaryCtaLabel, secondaryCtaLabel,
    heroSidebarCard { heading, subtext, "stats": stats[] { label, value }, ctaLabel },
  },
  heroOption2 {
    show, eyebrow, headline, subheadline, subheadlineAlign, primaryCtaLabel, secondaryCtaLabel,
    "imageUrl": image.asset->url,
    "imageAlt": image.alt,
    "backgroundColor": backgroundColor.hex,
    "buttonColor": buttonColor.hex,
    "fontColor": fontColor.hex,
  },
  highlightBanner {
    show, headline, leadText, highlightText, leftPoints, rightPoints, ctaLabel,
    "backgroundColor": backgroundColor.hex,
    "headlineColor": headlineColor.hex,
    "accentTextColor": accentTextColor.hex,
    "ctaButtonColor": ctaButtonColor.hex,
  },
  universityLogos {
    show, headline, ctaLabel,
    "logos": logos[] { "logoUrl": logo.asset->url, name },
    "backgroundColor": backgroundColor.hex,
    "headlineColor": headlineColor.hex,
    "ctaButtonColor": ctaButtonColor.hex,
  },
  "courseItems": courseItems[]->{
    "_id": _id,
    courseName, universityName,
    "universityLogoUrl": universityLogo.asset->url,
    "universityLogoAlt": universityLogo.alt,
    "universityLogoTitle": universityLogo.title,
    duration, fees, eligibility, badge, isFeatured,
  },
  "universityItems": universityItems[]->{
    "_id": _id,
    universityName,
    "universityLogoUrl": universityLogo.asset->url,
    "universityLogoAlt": universityLogo.alt,
    "universityLogoTitle": universityLogo.title,
    duration, approvedBy, fees, eligibility, badge, isFeatured,
  },
  iconStrip { show, "items": items[] { "iconUrl": icon.asset->url, label } },
  placementStats { show, eyebrow, heading, description, "stats": stats[] { value, label } },
  howWeHelp { show, heading, subheading, leftPoints, rightPoints, ctaLabel },
  ctaBand { show, headline, body, ctaLabel },
  faqs {
    show,
    "items": items[]{
      "_id": select(_type == "reference" => @->_id, _key),
      "question": select(_type == "reference" => @->question, question),
      "answer": select(_type == "reference" => @->answer, answer),
    },
  },
  aboutThisPage {
    show, eyebrow, heading,
    writtenBy { name, role, bio },
    reviewedBy { name, role, bio },
    approvedBy { name, role, bio },
  },
  seo { title, description, noIndex, dateModified },
}`;
