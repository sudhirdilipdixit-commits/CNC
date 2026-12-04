import { defineType, defineField } from "sanity";

const PERSONA_KEYS = [
  { title: "Working professional", value: "pro" },
  { title: "Recent graduate", value: "grad" },
  { title: "I run a business", value: "biz" },
  { title: "Not sure yet", value: "unsure" },
];

const BUDGET_ICONS = [
  { title: "Megaphone (Marketing)", value: "mega" },
  { title: "Trend (Finance)", value: "trend" },
  { title: "Bank (Banking)", value: "bank" },
  { title: "Users (HR)", value: "users" },
  { title: "Truck (Operations)", value: "truck" },
  { title: "Laptop (IT)", value: "laptop" },
  { title: "Heart (Healthcare)", value: "heart" },
  { title: "Award (Executive)", value: "award" },
];

export default defineType({
  name: "homepageAtlas",
  title: "Homepage (Atlas Design)",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "paths", title: "Compass / Paths" },
    { name: "promise", title: "Promise" },
    { name: "programmes", title: "Programmes" },
    { name: "budget", title: "Fee Range" },
    { name: "aiCounsellor", title: "AI Counsellor" },
    { name: "testimonials", title: "Testimonials" },
    { name: "whyUs", title: "Why Us" },
    { name: "blog", title: "Blog" },
    { name: "faq", title: "FAQ" },
    { name: "finalCta", title: "Final CTA" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", title: "Internal Title", type: "string", initialValue: "Homepage (Atlas) — default" }),

    /* ── Hero ───────────────────────────────────────────── */
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string" }),
        defineField({
          name: "steps",
          title: "Headline Steps (max 3)",
          description: "e.g. 'Compare.', 'Choose.', 'Begin.' — shown as a numbered sequence.",
          type: "array",
          of: [{ type: "string" }],
          validation: (R) => R.max(3),
        }),
        defineField({ name: "subheadline", title: "Sub-headline", type: "text", rows: 2 }),
        defineField({ name: "primaryCtaLabel", title: "Primary Button Text", type: "string" }),
        defineField({ name: "secondaryCtaLabel", title: "Secondary Button Text", type: "string" }),
        defineField({ name: "whatsappText", title: "WhatsApp Line Text", type: "string" }),
        defineField({
          name: "rating",
          title: "Rating Pill",
          type: "object",
          fields: [
            defineField({ name: "value", title: "Rating Value (e.g. 4.8)", type: "number" }),
            defineField({ name: "outOf", title: "Out Of (e.g. 5)", type: "number", initialValue: 5 }),
            defineField({ name: "needsVerification", title: "Needs Verification", type: "boolean", initialValue: true }),
          ],
        }),
        defineField({
          name: "stats",
          title: "Trust Stats",
          description: "e.g. '12,000+ learners placed', '150+ verified universities'",
          type: "array",
          of: [
            {
              type: "object",
              name: "heroStat",
              fields: [
                defineField({ name: "text", title: "Text", type: "string", validation: (R) => R.required() }),
                defineField({ name: "needsVerification", title: "Needs Verification", type: "boolean", initialValue: true }),
              ],
              preview: { select: { title: "text" } },
            },
          ],
        }),
      ],
    }),

    /* ── Compass / Paths ─────────────────────────────────── */
    defineField({
      name: "paths",
      title: "Compass / Paths Section",
      type: "object",
      group: "paths",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "string" }),
        defineField({
          name: "cards",
          title: "Persona Cards (max 4)",
          description: "One card per persona. Icon, colour and link target stay fixed in code — only the text here is editable.",
          type: "array",
          validation: (R) => R.max(4),
          of: [
            {
              type: "object",
              name: "pathCard",
              fields: [
                defineField({ name: "personaKey", title: "Persona", type: "string", options: { list: PERSONA_KEYS }, validation: (R) => R.required() }),
                defineField({ name: "title", title: "Card Title", type: "string" }),
                defineField({ name: "body", title: "Verdict Body Text", type: "text", rows: 2 }),
                defineField({ name: "linkLabel", title: "Link Label", type: "string" }),
              ],
              preview: { select: { title: "title", subtitle: "personaKey" } },
            },
          ],
        }),
      ],
    }),

    /* ── Promise ─────────────────────────────────────────── */
    defineField({
      name: "promise",
      title: "Promise Section",
      type: "object",
      group: "promise",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "body", title: "Body Text", type: "text", rows: 3 }),
        defineField({
          name: "commitments",
          title: "Commitments (checklist)",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({
          name: "steps",
          title: "Steps (max 3)",
          type: "array",
          validation: (R) => R.max(3),
          of: [
            {
              type: "object",
              name: "promiseStep",
              fields: [
                defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
                defineField({ name: "body", title: "Body", type: "text", rows: 2 }),
              ],
              preview: { select: { title: "title" } },
            },
          ],
        }),
      ],
    }),

    /* ── Programmes ──────────────────────────────────────── */
    defineField({
      name: "programmes",
      title: "Programmes Section",
      type: "object",
      group: "programmes",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "string" }),
        defineField({ name: "caption", title: "Caption (e.g. compare hint)", type: "string" }),
        defineField({
          name: "featuredCourses",
          title: "Featured Courses (max 3)",
          type: "array",
          of: [{ type: "reference", to: [{ type: "courseCard" }] }],
          validation: (R) => R.max(3),
          description: "Pick up to 3 course cards to show here. Falls back to placeholder data if empty.",
        }),
        defineField({ name: "browseLinkLabel", title: "\"Browse all\" Link Text", type: "string" }),
        defineField({ name: "browseLinkUrl", title: "\"Browse all\" Link URL", type: "string" }),
      ],
    }),

    /* ── Fee range / budget explorer ─────────────────────── */
    defineField({
      name: "budget",
      title: "Fee Range Section",
      type: "object",
      group: "budget",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "string" }),
        defineField({ name: "mainstreamLabel", title: "Mainstream Band Label", type: "string" }),
        defineField({ name: "mainstreamMin", title: "Mainstream Band Min (₹)", type: "number" }),
        defineField({ name: "mainstreamMax", title: "Mainstream Band Max (₹)", type: "number" }),
        defineField({ name: "sliderMin", title: "Slider Min (₹)", type: "number" }),
        defineField({ name: "sliderMax", title: "Slider Max (₹)", type: "number" }),
        defineField({ name: "sliderStep", title: "Slider Step (₹)", type: "number" }),
        defineField({
          name: "specializations",
          title: "Specialization Fee Cards",
          type: "array",
          of: [
            {
              type: "object",
              name: "budgetSpec",
              fields: [
                defineField({ name: "name", title: "Specialization Name", type: "string", validation: (R) => R.required() }),
                defineField({ name: "icon", title: "Icon", type: "string", options: { list: BUDGET_ICONS } }),
                defineField({ name: "minFee", title: "Min Fee (₹)", type: "number" }),
                defineField({ name: "maxFee", title: "Max Fee (₹)", type: "number" }),
                defineField({ name: "linkHref", title: "Link URL", type: "string" }),
                defineField({ name: "isPlaceholder", title: "Fee is a Placeholder (needs fact-check)", type: "boolean", initialValue: true }),
              ],
              preview: { select: { title: "name" } },
            },
          ],
        }),
        defineField({ name: "note", title: "Footnote", type: "text", rows: 2 }),
      ],
    }),

    /* ── AI Counsellor ────────────────────────────────────── */
    defineField({
      name: "aiCounsellor",
      title: "AI Counsellor Section",
      type: "object",
      group: "aiCounsellor",
      fields: [
        defineField({ name: "hookText", title: "Hook Text (highlighted)", type: "string" }),
        defineField({ name: "restText", title: "Rest of Headline", type: "string" }),
        defineField({ name: "leadParagraph", title: "Lead Paragraph", type: "text", rows: 3 }),
        defineField({
          name: "steps",
          title: "Question Steps (6)",
          type: "array",
          of: [{ type: "string" }],
        }),
        defineField({ name: "ctaLabel", title: "CTA Label", type: "string" }),
        defineField({ name: "noEmailText", title: "\"No Email Required\" Text", type: "string" }),
        defineField({ name: "caption", title: "Caption", type: "string" }),
      ],
    }),

    /* ── Testimonials ─────────────────────────────────────── */
    defineField({
      name: "testimonials",
      title: "Testimonials Section",
      type: "object",
      group: "testimonials",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({
          name: "items",
          title: "Testimonials (in display order)",
          type: "array",
          of: [{ type: "reference", to: [{ type: "testimonial" }] }],
        }),
      ],
    }),

    /* ── Why Us ───────────────────────────────────────────── */
    defineField({
      name: "whyUs",
      title: "Why Us Section",
      type: "object",
      group: "whyUs",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({
          name: "rows",
          title: "Comparison Rows",
          type: "array",
          of: [
            {
              type: "object",
              name: "whyUsRow",
              fields: [
                defineField({ name: "label", title: "Row Label", type: "string", validation: (R) => R.required() }),
                defineField({ name: "aggregatorValue", title: "Typical Aggregator", type: "string" }),
                defineField({ name: "ourValue", title: "CollegeNCourses", type: "string" }),
              ],
              preview: { select: { title: "label" } },
            },
          ],
        }),
      ],
    }),

    /* ── Blog ─────────────────────────────────────────────── */
    defineField({
      name: "blog",
      title: "Blog Section",
      type: "object",
      group: "blog",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "string" }),
        defineField({ name: "readAllLabel", title: "\"Read all\" Link Text", type: "string" }),
        defineField({ name: "readAllUrl", title: "\"Read all\" Link URL", type: "string" }),
        defineField({
          name: "postCount",
          title: "Number of Latest Posts to Show",
          type: "number",
          initialValue: 3,
          description: "Posts are always the N most recently published — fetched automatically, not picked here.",
        }),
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
        defineField({ name: "introText", title: "Intro / Side Note Text", type: "text", rows: 2 }),
        defineField({
          name: "items",
          title: "FAQ Items (in display order)",
          type: "array",
          of: [{ type: "reference", to: [{ type: "faq" }] }],
          description: "Pick FAQs from the FAQ Library, in the order they should appear. Falls back to placeholder Q&A if empty.",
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
        defineField({ name: "subheading", title: "Sub-heading", type: "text", rows: 2 }),
        defineField({ name: "ctaLabel", title: "Button Text", type: "string" }),
        defineField({ name: "counsellorNote", title: "Counsellor Photos Caption", type: "string" }),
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
