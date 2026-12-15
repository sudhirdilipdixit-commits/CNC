import { defineType, defineField } from "sanity";

export default defineType({
  name: "eastZoneLandingPage",
  title: "East Zone Distance MBA Landing Page",
  type: "document",
  description: "The /top-10-distance-mba-universities-east-zone/ campaign landing page — curated Top 10 list and FAQs.",
  fields: [
    defineField({
      name: "title",
      title: "Internal Title",
      type: "string",
      initialValue: "East Zone Distance MBA Landing Page",
    }),
    defineField({
      name: "pageTitle",
      title: "Page Title",
      type: "string",
      description:
        "On-page/SEO title shown in the browser tab, search results and social previews. Leave blank to use the default title hardcoded in the page.",
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "pageTitle" },
      description:
        "Drives this page's canonical URL and structured data. The page is currently always served at the fixed route /top-10-distance-mba-universities-east-zone/ — changing this does not move the live page, only the canonical/Open Graph URL referenced in its metadata.",
    }),
    defineField({
      name: "topTen",
      title: "Top 10 Leaderboard",
      type: "array",
      description: "Curated ranking — array order is the rank shown (1st item = #1).",
      of: [
        {
          type: "object",
          name: "topTenEntry",
          fields: [
            defineField({
              name: "university",
              title: "University",
              type: "reference",
              to: [{ type: "universityCard" }],
              validation: (R) => R.required(),
            }),
            defineField({
              name: "why",
              title: "Why it's ranked here",
              type: "text",
              rows: 3,
              description: "Short curated blurb explaining this university's placement.",
            }),
          ],
          preview: {
            select: { title: "university.universityName", subtitle: "why" },
          },
        },
      ],
    }),
    defineField({
      name: "faqs",
      title: "FAQ Section",
      type: "array",
      of: [{ type: "reference", to: [{ type: "faq" }] }],
      description: "Pick FAQs from the shared FAQ Library, in the order they should appear.",
    }),
  ],
  preview: { select: { title: "title" } },
});
