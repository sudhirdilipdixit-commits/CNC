import { defineType, defineField } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "quote",
      title: "Quote",
      type: "text",
      rows: 4,
      validation: (R) => R.required(),
    }),
    defineField({
      name: "role",
      title: "Role / Employer",
      type: "string",
      description: "e.g. 'Senior Manager at Tech Mahindra'",
    }),
    defineField({
      name: "city",
      title: "City",
      type: "string",
    }),
    defineField({
      name: "programme",
      title: "Programme",
      type: "string",
      description: "e.g. 'Symbiosis Online MBA'",
    }),
    defineField({
      name: "cohortYear",
      title: "Cohort Year",
      type: "string",
      description: "e.g. '2023'",
    }),
    defineField({
      name: "consentGiven",
      title: "Consent on File",
      type: "boolean",
      initialValue: false,
      description: "Tick only once the learner has signed off on using their name, photo and quote publicly.",
    }),
    defineField({
      name: "isFeatured",
      title: "Featured",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "role" },
  },
});
