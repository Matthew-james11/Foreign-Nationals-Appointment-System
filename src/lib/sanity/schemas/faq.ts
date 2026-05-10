import { defineField, defineType } from "sanity";

export const faqSchema = defineType({
  name: "faqItem",
  title: "FAQ Item",
  type: "document",
  fields: [
    defineField({ name: "locale", type: "string" }),
    defineField({ name: "question", type: "string" }),
    defineField({ name: "answer", type: "text" }),
  ],
});
