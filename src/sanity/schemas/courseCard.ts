import { defineType, defineField } from "sanity";

export default defineType({
  name: "courseCard",
  title: "Course Card",
  type: "document",
  fields: [
    defineField({
      name: "internalName",
      title: "Internal Name",
      type: "string",
      description: "Used in Sanity only — e.g. 'Amity Online MBA Marketing 2026'",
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
      name: "courseName",
      title: "Course Name",
      type: "string",
      description: "e.g. 'Online MBA in Marketing Management'",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "universityName",
      title: "University Name",
      type: "string",
      description: "e.g. 'Amity University Online'",
    }),
    defineField({
      name: "duration",
      title: "Duration",
      type: "string",
      description: "e.g. '2 Years' or '18 Months'",
    }),
    defineField({
      name: "fees",
      title: "Fees (display)",
      type: "string",
      description: "Shown on the card — e.g. '₹80,000 – ₹1,20,000'",
    }),
    defineField({
      name: "eligibility",
      title: "Eligibility",
      type: "string",
      description: "e.g. 'Graduation in any stream | Min. 50% marks'",
    }),
    defineField({
      name: "badge",
      title: "Badge (optional)",
      type: "string",
      description: "e.g. 'Top Pick' or 'Most Popular'",
    }),
    defineField({
      name: "approvedBy",
      title: "Approved / Accredited By",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. UGC-DEB, AICTE, NAAC A++",
    }),
    defineField({
      name: "isFeatured",
      title: "Featured (highlighted card)",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "courseName", subtitle: "universityName", media: "universityLogo" },
  },
});
