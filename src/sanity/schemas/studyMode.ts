import { defineType, defineField } from "sanity";

const MODE_KEYS = [
  { title: "Online MBA", value: "online" },
  { title: "Distance MBA", value: "distance" },
  { title: "Executive MBA", value: "exec" },
];

export default defineType({
  name: "studyMode",
  title: "Study Mode (Online / Distance / Executive)",
  type: "document",
  description:
    "One document per MBA delivery mode. Drives the Programs page route planner, mode cards, cost chart and comparison table all at once — edit a figure here and it updates everywhere it's shown.",
  fields: [
    defineField({
      name: "modeKey",
      title: "Mode",
      type: "string",
      options: { list: MODE_KEYS, layout: "radio" },
      description: "Fixed identity used to match this mode to its icon, colour and position in code. There should be exactly one document per mode.",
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
  preview: {
    select: { title: "name", subtitle: "modeKey" },
  },
});
