import { defineField, defineType } from "sanity";

export const trainer = defineType({
  name: "trainer",
  title: "Trainers",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "expertise", title: "Expertise", type: "string" }),
    defineField({ name: "certifications", title: "Certifications", type: "string" }),
    defineField({ name: "experience", title: "Experience", type: "string" }),
    defineField({ name: "specialization", title: "Specialization", type: "text" }),
    defineField({ name: "image", title: "Trainer Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", title: "Display Order", type: "number" })
  ]
});
