import { defineType, defineField } from "sanity";

const MODE_KEY_LIST = [
  { title: "Online MBA", value: "online" },
  { title: "Distance MBA", value: "distance" },
  { title: "Executive MBA", value: "exec" },
];

export default defineType({
  name: "programsPage",
  title: "Programs Page",
  type: "document",
  description: "The /programs/ page — compares Online, Distance and Executive MBA routes.",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "studyModes", title: "Study Modes (3 Cards)" },
    { name: "routes", title: "Routes" },
    { name: "costs", title: "Cost & Time" },
    { name: "compare", title: "Compare Table" },
    { name: "situations", title: "Situations" },
    { name: "universities", title: "Universities Map" },
    { name: "verify", title: "Verify UGC-DEB" },
    { name: "faq", title: "FAQ" },
    { name: "finalCta", title: "Final CTA" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "title", title: "Internal Title", type: "string", initialValue: "Programs Page — default" }),

    /* ── Hero ───────────────────────────────────────────── */
    defineField({
      name: "hero",
      title: "Hero",
      type: "object",
      group: "hero",
      fields: [
        defineField({ name: "headingPlain", title: "Headline — Plain Part", type: "string", description: "e.g. 'One MBA.'" }),
        defineField({ name: "headingLined", title: "Headline — Underlined Part", type: "string", description: "e.g. 'Three routes.'" }),
        defineField({ name: "subheadline", title: "Sub-headline", type: "text", rows: 2 }),
        defineField({
          name: "stats",
          title: "Trust Stats",
          type: "array",
          of: [
            {
              type: "object",
              name: "programsHeroStat",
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

    /* ── Study Mode cards (Online / Distance / Executive) ─── */
    defineField({
      name: "studyModes",
      title: "Study Mode Cards",
      type: "array",
      group: "studyModes",
      description: "Exactly 3 cards — Online, Distance, Executive. Drives the route cards, cost chart, compare table and route planner all at once.",
      validation: (R) => R.length(3),
      of: [
        {
          type: "object",
          name: "studyModeCard",
          fields: [
            defineField({
              name: "modeKey",
              title: "Mode",
              type: "string",
              options: { list: MODE_KEY_LIST, layout: "radio" },
              description: "Fixed identity used to match this card to its icon, colour and position in code. There should be exactly one card per mode.",
              validation: (R) => R.required(),
            }),
            defineField({ name: "name", title: "Display Name", type: "string", description: "e.g. 'Online MBA'", validation: (R) => R.required() }),
            defineField({ name: "code", title: "Roundel Letter", type: "string", description: "Single letter shown in the route badge, e.g. 'O'", validation: (R) => R.required().max(2) }),
            defineField({ name: "href", title: "Programme Page URL", type: "string", description: "e.g. '/online-mba/'", validation: (R) => R.required() }),
            defineField({
              name: "order",
              title: "Display Order",
              type: "number",
              description: "Lowest first, e.g. Online=1, Distance=2, Executive=3.",
              validation: (R) => R.required(),
            }),

            defineField({ name: "feeMin", title: "Fee — Minimum (₹)", type: "number", validation: (R) => R.required() }),
            defineField({ name: "feeMax", title: "Fee — Maximum (₹)", type: "number", validation: (R) => R.required() }),
            defineField({ name: "feeNeedsVerification", title: "Fee Needs Verification", type: "boolean", initialValue: true }),

            defineField({ name: "durationMinMonths", title: "Duration — Minimum (months)", type: "number", validation: (R) => R.required() }),
            defineField({ name: "durationMaxMonths", title: "Duration — Maximum (months)", type: "number", validation: (R) => R.required() }),

            defineField({ name: "campusText", title: "Campus Attendance — Short (route card)", type: "string", description: "e.g. 'Not needed. Live classes online'" }),
            defineField({ name: "compareCampusText", title: "Campus Attendance — Compare Table", type: "string", description: "Shorter, fits a table cell — e.g. 'None' or 'Weekend sessions'" }),

            defineField({ name: "bestForShort", title: "\"Best For\" — Route Card Sentence", type: "string", description: "e.g. 'For working professionals who can't take a break.'" }),
            defineField({ name: "bestForCompare", title: "\"Best For\" — Compare Table Label", type: "string", description: "Short label, e.g. 'Working professionals'" }),

            defineField({ name: "approvalBody", title: "Regulatory Approval", type: "string", description: "e.g. 'UGC-DEB' or 'AICTE / UGC'" }),

            defineField({ name: "howYouLearnTitle", title: "\"How You Learn\" — Title", type: "string", description: "e.g. 'Live online classes'" }),
            defineField({ name: "howYouLearnDetail", title: "\"How You Learn\" — Detail Line", type: "string", description: "e.g. 'plus recordings'" }),

            defineField({ name: "workWhileStudyingLabel", title: "\"Work While Studying\" — Label", type: "string", description: "e.g. 'Yes' or 'Yes, built for it'" }),

            defineField({ name: "workExperienceNeededLabel", title: "\"Work Experience Needed\" — Label", type: "string", description: "e.g. 'Not required' or 'Usually 3+ years'" }),
            defineField({
              name: "workExperienceNeededStatus",
              title: "\"Work Experience Needed\" — Status",
              type: "string",
              options: { list: [{ title: "Not required (plain text)", value: "none" }, { title: "Partially required (flagged icon)", value: "partial" }] },
              initialValue: "none",
            }),
          ],
          preview: { select: { title: "name", subtitle: "modeKey" } },
        },
      ],
    }),

    /* ── Routes / mode cards ─────────────────────────────── */
    defineField({
      name: "routes",
      title: "Routes Section",
      type: "object",
      group: "routes",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "text", rows: 2 }),
        defineField({ name: "feeCaption", title: "Fee Caption", type: "string", description: "e.g. 'Total programme fees, indicative for 2026–27.'" }),
        defineField({ name: "feeCaptionNeedsVerification", title: "Fee Caption Needs Verification", type: "boolean", initialValue: true }),
      ],
    }),

    /* ── Cost & time chart ────────────────────────────────── */
    defineField({
      name: "costs",
      title: "Cost & Time Section",
      type: "object",
      group: "costs",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "string" }),
        defineField({ name: "sliderMin", title: "Budget Slider Min (₹)", type: "number" }),
        defineField({ name: "sliderMax", title: "Budget Slider Max (₹)", type: "number" }),
        defineField({ name: "sliderStep", title: "Budget Slider Step (₹)", type: "number" }),
        defineField({ name: "sliderDefault", title: "Budget Slider Default (₹)", type: "number" }),
        defineField({
          name: "notes",
          title: "Cost Notes",
          type: "array",
          of: [
            {
              type: "object",
              name: "costNote",
              fields: [
                defineField({ name: "label", title: "Bold Label", type: "string", validation: (R) => R.required() }),
                defineField({ name: "body", title: "Body", type: "string" }),
                defineField({ name: "needsVerification", title: "Needs Verification", type: "boolean", initialValue: false }),
              ],
              preview: { select: { title: "label", subtitle: "body" } },
            },
          ],
        }),
      ],
    }),

    /* ── Compare table ────────────────────────────────────── */
    defineField({
      name: "compare",
      title: "Compare Table Section",
      type: "object",
      group: "compare",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "subheading", title: "Sub-heading", type: "string" }),
        defineField({ name: "note", title: "Footnote", type: "string" }),
      ],
    }),

    /* ── Situations ───────────────────────────────────────── */
    defineField({
      name: "situations",
      title: "Situations Section",
      type: "object",
      group: "situations",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({
          name: "items",
          title: "Situation Cards (max 4)",
          type: "array",
          validation: (R) => R.max(4),
          of: [
            {
              type: "object",
              name: "situationItem",
              fields: [
                defineField({ name: "prefix", title: "Small Prefix (e.g. \"If you're\")", type: "string" }),
                defineField({ name: "question", title: "Question / Situation", type: "string", validation: (R) => R.required() }),
                defineField({ name: "answer", title: "Recommendation Text", type: "text", rows: 2 }),
                defineField({
                  name: "recommendedModeKeys",
                  title: "Recommended Mode(s)",
                  type: "array",
                  of: [{ type: "string" }],
                  options: { list: MODE_KEY_LIST },
                }),
              ],
              preview: { select: { title: "question" } },
            },
          ],
        }),
      ],
    }),

    /* ── Universities map ─────────────────────────────────── */
    defineField({
      name: "universities",
      title: "Universities Map Section",
      type: "object",
      group: "universities",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({
          name: "cities",
          title: "Cities / Stations",
          type: "array",
          of: [
            {
              type: "object",
              name: "cityStation",
              fields: [
                defineField({ name: "name", title: "City Name", type: "string", validation: (R) => R.required() }),
                defineField({ name: "region", title: "Region / State", type: "string" }),
                defineField({ name: "x", title: "Map X Position", type: "number", description: "SVG map x-coordinate (see prototype network map).", validation: (R) => R.required() }),
                defineField({ name: "y", title: "Map Y Position", type: "number", description: "SVG map y-coordinate.", validation: (R) => R.required() }),
                defineField({
                  name: "side",
                  title: "Label Side",
                  type: "string",
                  options: { list: [{ title: "Left", value: "l" }, { title: "Right", value: "r" }, { title: "Top", value: "t" }, { title: "Bottom", value: "b" }] },
                }),
                defineField({
                  name: "universities",
                  title: "Universities in this City",
                  type: "array",
                  of: [
                    {
                      type: "object",
                      name: "cityUniversity",
                      fields: [
                        defineField({ name: "name", title: "University Name", type: "string", validation: (R) => R.required() }),
                        defineField({ name: "shortName", title: "Short Name", type: "string", description: "e.g. 'LPU Online'" }),
                        defineField({
                          name: "modeKeys",
                          title: "Modes Offered",
                          type: "array",
                          of: [{ type: "string" }],
                          options: { list: MODE_KEY_LIST },
                        }),
                        defineField({ name: "flag", title: "Verification Flag Note (optional)", type: "string", description: "e.g. 'Location not stated on live page'" }),
                      ],
                      preview: { select: { title: "name", subtitle: "shortName" } },
                    },
                  ],
                }),
              ],
              preview: { select: { title: "name", subtitle: "region" } },
            },
          ],
        }),
      ],
    }),

    /* ── Verify UGC-DEB ───────────────────────────────────── */
    defineField({
      name: "verify",
      title: "Verify UGC-DEB Section",
      type: "object",
      group: "verify",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "body", title: "Explainer Body", type: "text", rows: 3 }),
        defineField({
          name: "steps",
          title: "Steps",
          type: "array",
          of: [
            {
              type: "object",
              name: "verifyStep",
              fields: [
                defineField({ name: "title", title: "Title", type: "string", validation: (R) => R.required() }),
                defineField({ name: "body", title: "Body", type: "text", rows: 2 }),
              ],
              preview: { select: { title: "title" } },
            },
          ],
        }),
        defineField({ name: "redFlags", title: "Red Flags (checklist)", type: "array", of: [{ type: "string" }] }),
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
        defineField({ name: "subheading", title: "Sub-heading", type: "text", rows: 2 }),
        defineField({ name: "ctaLabel", title: "Button Text", type: "string" }),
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
