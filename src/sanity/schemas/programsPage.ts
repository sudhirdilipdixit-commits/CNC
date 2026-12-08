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
  description: "The /programs/ page — compares Online, Distance and Executive MBA routes. Study Mode facts (fees, duration, approval) live on the Study Mode documents, not here.",
  groups: [
    { name: "hero", title: "Hero", default: true },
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
