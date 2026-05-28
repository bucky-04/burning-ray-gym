import { defineField, defineType } from "sanity";

export const review = defineType({
  name: "review",
  title: "Reviews",
  type: "document",
  fields: [
    defineField({ name: "reviewerName", title: "Reviewer Name", type: "string", validation: (Rule) => Rule.required() }),
    defineField({ name: "rating", title: "Rating", type: "number", initialValue: 5 }),
    defineField({ name: "reviewText", title: "Review Text", type: "text" }),
    defineField({ name: "reviewerImage", title: "Reviewer Image", type: "image" }),
    defineField({ name: "source", title: "Source", type: "string", initialValue: "Google" })
  ]
});
