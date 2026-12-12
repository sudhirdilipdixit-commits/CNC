import { defineType, defineField } from "sanity";

export default defineType({
  name: "universityCard",
  title: "University Card",
  type: "document",
  fields: [
    defineField({
      name: "internalName",
      title: "Internal Name",
      type: "string",
      description: "Used in Sanity only — e.g. 'Amity Online MBA 2026'",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "universityLogo",
      title: "University Logo",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt Text", type: "string", description: "Describe the logo for screen readers and SEO, e.g. 'Amity University Online logo'" }),
        defineField({ name: "title", title: "Title", type: "string", description: "Tooltip shown on hover" }),
        defineField({ name: "description", title: "Description", type: "text", rows: 2, description: "Optional longer description for accessibility" }),
      ],
    }),
    defineField({
      name: "universityName",
      title: "University Name",
      type: "string",
      description: "e.g. 'Amity University Online'",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: "e.g. '2 Years'",
    }),
    defineField({
      name: "approvedBy",
      title: "Approved / Accredited By",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. UGC-DEB, AICTE, NBA, NAAC A++",
    }),
    defineField({
      name: "fees",
      title: "Fees (display)",
      type: "string",
      description: "Shown on the card — e.g. '₹1,20,000/year'",
    }),
    defineField({
      name: "eligibility",
      title: "Eligibility",
      type: "string",
      description: "e.g. 'Graduation in any stream | Min. 50%'",
    }),
    defineField({
      name: "badge",
      title: "Badge (optional)",
      type: "string",
      description: "e.g. 'NAAC A++' or 'Top Ranked'",
    }),
    defineField({
      name: "isFeatured",
      title: "Featured (highlighted card)",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "studyMode",
      title: "Study Mode",
      type: "string",
      options: {
        list: [
          { title: "Online MBA", value: "online" },
          { title: "Distance MBA", value: "distance" },
          { title: "Executive MBA", value: "exec" },
        ],
      },
    }),
    defineField({
      name: "feeAmount",
      title: "Total Fee (₹, numeric)",
      type: "number",
      description: "Numeric total programme fee — used for budget filtering/sorting. Keep in sync with the display 'Fees' field above.",
    }),
    defineField({
      name: "popularityOrder",
      title: "Popularity Order",
      type: "number",
      description: "Lower number = shown first under 'Most enquired' sorting. Leave blank for unranked.",
    }),
    defineField({
      name: "isEastZone",
      title: "Based in East Zone",
      type: "boolean",
      initialValue: false,
      description: "Enable for universities headquartered/campused in the East Zone (Kolkata, Bhubaneswar, Guwahati, etc).",
    }),
    defineField({
      name: "eastZoneCity",
      title: "East Zone City",
      type: "string",
      description: "e.g. 'Kolkata, West Bengal'. Only used when 'Based in East Zone' is enabled.",
      hidden: ({ parent }) => !parent?.isEastZone,
    }),
  ],
  preview: {
    select: { title: "universityName", subtitle: "internalName", media: "universityLogo" },
  },
});
