import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonials",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Client Name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "goal", title: "Goal", type: "string" }),
    defineField({ name: "quote", title: "Quote", type: "text" }),
    defineField({ name: "image", title: "Client Image", type: "image", options: { hotspot: true } })
  ]
});
