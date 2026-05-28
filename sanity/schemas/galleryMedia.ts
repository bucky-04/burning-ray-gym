import { defineField, defineType } from "sanity";

export const galleryMedia = defineType({
  name: "galleryMedia",
  title: "Gallery Media",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (Rule) => Rule.required() }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["Workout", "Transformation", "Studio", "Reel", "Trainer", "Event"] }
    }),
    defineField({ name: "image", title: "Media Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "video", title: "Media Video File", type: "file" }),
    defineField({ name: "instagramUrl", title: "Instagram Post/Reel URL", type: "url" }),
    defineField({ name: "caption", title: "Caption", type: "text" }),
    defineField({ name: "order", title: "Display Order", type: "number" })
  ]
});
