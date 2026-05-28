import { defineField, defineType } from "sanity";

export const membershipPlan = defineType({
  name: "membershipPlan",
  title: "Membership Plans",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Plan Name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "price", title: "Price Label", type: "string" }),
    defineField({ name: "period", title: "Period", type: "string" }),
    defineField({ name: "highlight", title: "Highlight Badge", type: "string" }),
    defineField({ name: "features", title: "Features", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "order", title: "Display Order", type: "number" })
  ]
});
