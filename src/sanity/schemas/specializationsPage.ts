import { defineType, defineField } from "sanity";

const SPEC_ID_LIST = [
  { title: "Marketing Management", value: "marketing" },
  { title: "Finance Management", value: "finance" },
  { title: "Human Resource Management", value: "hr" },
  { title: "Business Analytics", value: "analytics" },
  { title: "Digital Marketing", value: "digital" },
  { title: "Operations Management", value: "operations" },
  { title: "Banking & Finance", value: "banking" },
  { title: "IT & Systems Management", value: "it" },
  { title: "Supply Chain Management", value: "scm" },
  { title: "Project Management", value: "project" },
  { title: "International Business Management", value: "ib" },
  { title: "Retail Management", value: "retail" },
];

const FAMILY_LIST = [
  { title: "Growth & brand", value: "growth" },
  { title: "Money & markets", value: "money" },
  { title: "Data & tech", value: "data" },
  { title: "Operations", value: "ops" },
  { title: "People & global", value: "people" },
];

const BADGE_LIST = [
  { title: "None", value: "none" },
  { title: "Most chosen", value: "mostChosen" },
  { title: "Highest entry pay", value: "highestPay" },
  { title: "Fastest growing", value: "fastestGrowing" },
];

export default defineType({
  name: "specializationsPage",
  title: "Specializations Guide Page",
  type: "document",
  description: "The /specializations-guide/ hub page — compares all 12 MBA specializations.",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "specializations", title: "Specializations (12 Cards)" },
    { name: "careerMap", title: "Career Map" },
    { name: "fiveQuestions", title: "Five Questions" },
    { name: "newTracks", title: "New For 2026" },
    { name: "faq", title: "FAQ" },
    { name: "finalCta", title: "Final CTA" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", title: "Internal Title", type: "string", initialValue: "Specializations Guide Page — default" }),

    /* ── Hero ───────────────────────────────────────────── */
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string", initialValue: "MBA Specializations Guide · 2026–27" }),
        defineField({ name: "headingPlain", title: "Headline — Plain Part", type: "string", description: "e.g. '12 specializations.' Keep this short — a long word here can wrap awkwardly at the large hero type size." }),
        defineField({ name: "headingLined", title: "Headline — Underlined Part", type: "string", description: "e.g. 'Find your direction.'" }),
        defineField({ name: "subheadline", title: "Sub-headline", type: "text", rows: 3 }),
      ],
    }),

    /* ── Specialization cards ─────────────────────────────── */
    defineField({
      name: "specializations",
      title: "Specialization Cards",
      type: "array",
      group: "specializations",
      description:
        "One card per specialization. The finder, quiz, career map and compare tray are all driven by this list, matched to icon/colour by Spec ID (fixed in code).",
      validation: (R) => R.min(1),
      of: [
        {
          type: "object",
          name: "specCard",
          fields: [
            defineField({
              name: "specId",
              title: "Spec ID",
              type: "string",
              options: { list: SPEC_ID_LIST },
              description: "Fixed identity used to match this card to its icon, colour and map/finder/quiz logic in code. One card per ID.",
              validation: (R) => R.required(),
            }),
            defineField({ name: "name", title: "Display Name", type: "string", validation: (R) => R.required() }),
            defineField({ name: "shortName", title: "Short Name", type: "string", description: "Used on the map pin and compare-table header, e.g. 'Digital'" }),
            defineField({
              name: "family",
              title: "Career Region",
              type: "string",
              options: { list: FAMILY_LIST, layout: "radio" },
              validation: (R) => R.required(),
            }),
            defineField({
              name: "routeSlug",
              title: "Detail Page Slug",
              type: "string",
              description: "e.g. 'marketing' links to /specializations-guide/marketing/",
              validation: (R) => R.required(),
            }),
            defineField({ name: "description", title: "Description", type: "text", rows: 2, validation: (R) => R.required() }),
            defineField({ name: "salaryMinLakh", title: "Post-MBA Salary — Min (₹ lakh)", type: "number", validation: (R) => R.required() }),
            defineField({ name: "salaryMaxLakh", title: "Post-MBA Salary — Max (₹ lakh)", type: "number", validation: (R) => R.required() }),
            defineField({ name: "salaryNeedsVerification", title: "Salary Needs Verification", type: "boolean", initialValue: true }),
            defineField({
              name: "demandPips",
              title: "Demand Meter (1–5 pips)",
              type: "number",
              options: { list: [1, 2, 3, 4, 5] },
              validation: (R) => R.required().min(1).max(5),
            }),
            defineField({
              name: "demandScore",
              title: "Demand Score (decimal)",
              type: "number",
              description:
                "Editorial score driving the 'Fastest growing' sort and the career map's horizontal position. Not shown directly — back it with a hiring-trend source before launch.",
              validation: (R) => R.required(),
            }),
            defineField({ name: "bestFor", title: "\"Best for\" Line", type: "string" }),
            defineField({
              name: "roles",
              title: "Typical Roles (up to 3)",
              type: "array",
              of: [{ type: "string" }],
              validation: (R) => R.max(3),
            }),
            defineField({ name: "badge", title: "Badge", type: "string", options: { list: BADGE_LIST }, initialValue: "none" }),
            defineField({ name: "badgeNeedsVerification", title: "Badge Needs Verification", type: "boolean", initialValue: false }),
          ],
          preview: { select: { title: "name", subtitle: "family" } },
        },
      ],
    }),

    /* ── Career map ───────────────────────────────────────── */
    defineField({
      name: "careerMap",
      title: "Career Map Section",
      type: "object",
      group: "careerMap",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "text", rows: 2 }),
        defineField({
          name: "topLeft",
          title: "Top-left Quadrant",
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", initialValue: "Established" }),
            defineField({ name: "sub", title: "Sub-label", type: "string", initialValue: "Well paid, steady hiring" }),
          ],
        }),
        defineField({
          name: "topRight",
          title: "Top-right Quadrant",
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", initialValue: "High ground" }),
            defineField({ name: "sub", title: "Sub-label", type: "string", initialValue: "Well paid and growing" }),
          ],
        }),
        defineField({
          name: "bottomLeft",
          title: "Bottom-left Quadrant",
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", initialValue: "Steady ground" }),
            defineField({ name: "sub", title: "Sub-label", type: "string", initialValue: "Specialist, stable" }),
          ],
        }),
        defineField({
          name: "bottomRight",
          title: "Bottom-right Quadrant",
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", initialValue: "Rising" }),
            defineField({ name: "sub", title: "Sub-label", type: "string", initialValue: "Growing, pay catching up" }),
          ],
        }),
        defineField({ name: "note", title: "Footnote", type: "text", rows: 2 }),
        defineField({ name: "noteNeedsVerification", title: "Footnote Needs Verification", type: "boolean", initialValue: true }),
      ],
    }),

    /* ── Five questions ───────────────────────────────────── */
    defineField({
      name: "fiveQuestions",
      title: "Five Questions Section",
      type: "object",
      group: "fiveQuestions",
      description: "The quiz's own 5 questions and scoring are fixed in code. This is just the intro copy around it.",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "text", rows: 2 }),
        defineField({
          name: "notes",
          title: "Side Notes (3 bullet lines)",
          type: "array",
          of: [{ type: "string" }],
          validation: (R) => R.max(3),
        }),
      ],
    }),

    /* ── New for 2026 ─────────────────────────────────────── */
    defineField({
      name: "newTracks",
      title: "New For 2026 Section",
      type: "object",
      group: "newTracks",
      fields: [
        defineField({ name: "chip", title: "Chip Label", type: "string", initialValue: "New on the map · 2026" }),
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "text", rows: 2 }),
        defineField({
          name: "tracks",
          title: "Tracks",
          type: "array",
          validation: (R) => R.max(3),
          of: [
            {
              type: "object",
              name: "trackItem",
              fields: [
                defineField({ name: "status", title: "Status Chip", type: "string", description: "e.g. 'Elective track', 'Full specialization', 'Niche, growing'" }),
                defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
                defineField({ name: "description", title: "Description", type: "text", rows: 2 }),
                defineField({ name: "whereLabel", title: "\"Where\" Label", type: "string", description: "e.g. 'Offered within', 'Launched at', 'Why now'" }),
                defineField({ name: "whereItems", title: "Where Items", type: "array", of: [{ type: "string" }] }),
                defineField({ name: "needsVerification", title: "Needs Verification", type: "boolean", initialValue: true }),
              ],
              preview: { select: { title: "title", subtitle: "status" } },
            },
          ],
        }),
        defineField({ name: "askHeading", title: "\"Ask one question\" — Heading", type: "string" }),
        defineField({ name: "askBody", title: "\"Ask one question\" — Body", type: "text", rows: 2 }),
        defineField({ name: "askCtaLabel", title: "\"Ask one question\" — Button Text", type: "string" }),
      ],
    }),

    /* ── FAQ ──────────────────────────────────────────────── */
    defineField({
      name: "faq",
      title: "FAQ Section",
      type: "object",
      group: "faq",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({
          name: "items",
          title: "FAQ Items (in display order)",
          type: "array",
          of: [{ type: "reference", to: [{ type: "faq" }] }],
          description: "Pick FAQs from the shared FAQ Library, in the order they should appear. Falls back to placeholder Q&A if empty.",
        }),
      ],
    }),

    /* ── Final CTA ────────────────────────────────────────── */
    defineField({
      name: "finalCta",
      title: "Final CTA Band",
      type: "object",
      group: "finalCta",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "body", title: "Body", type: "text", rows: 2 }),
        defineField({ name: "counsellorNote", title: "Counsellor Note", type: "string", description: "e.g. 'Senior counsellors, ready to call you'" }),
        defineField({ name: "counsellorNoteNeedsVerification", title: "Counsellor Note Needs Verification", type: "boolean", initialValue: true }),
        defineField({ name: "primaryCtaLabel", title: "Primary Button Text", type: "string" }),
        defineField({ name: "secondaryCtaLabel", title: "Secondary Button Text", type: "string" }),
      ],
    }),

    /* ── SEO ──────────────────────────────────────────────── */
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "object",
      group: "seo",
      fields: [
        defineField({ name: "title", title: "Meta Title", type: "string" }),
        defineField({ name: "description", title: "Meta Description", type: "text", rows: 2 }),
        defineField({ name: "ogImage", title: "OG Image", type: "image" }),
      ],
    }),
  ],
  preview: { select: { title: "title" } },
});
