import { defineField, defineType } from "sanity";

export const heroContent = defineType({
  name: "heroContent",
  title: "Hero Content",
  type: "document",
  fields: [
    defineField({ name: "headline", title: "Headline", type: "string" }),
    defineField({ name: "subheadline", title: "Subheadline", type: "text" }),
    defineField({ name: "backgroundImage", title: "Background Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "primaryCta", title: "Primary CTA", type: "string" }),
    defineField({ name: "secondaryCta", title: "Secondary CTA", type: "string" })
  ]
});
