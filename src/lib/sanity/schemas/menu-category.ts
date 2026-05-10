import { defineField, defineType } from "sanity";

const localeField = defineField({
  name: "locale",
  type: "string",
  options: {
    list: ["ko", "en", "ja", "zh-cn", "zh-tw"],
  },
  validation: (rule) => rule.required(),
});

export const menuItemSchema = defineType({
  name: "menuItem",
  title: "Menu Item",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (rule) => rule.required() }),
    localeField,
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "image", type: "url", validation: (rule) => rule.required() }),
    defineField({ name: "category", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "basePriceUsd",
      title: "Base price in USD before service fee",
      type: "number",
      validation: (rule) => rule.required().positive().precision(2),
    }),
    defineField({ name: "signatureNote", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "ingredients",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({ name: "allergenNote", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "bestFor",
      type: "array",
      of: [{ type: "string" }],
      validation: (rule) => rule.required().min(1),
    }),
  ],
});

export const menuCategorySchema = defineType({
  name: "menuCategory",
  title: "Menu Category",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (rule) => rule.required() }),
    localeField,
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "text", validation: (rule) => rule.required() }),
    defineField({
      name: "items",
      type: "array",
      of: [{ type: "reference", to: [{ type: "menuItem" }] }],
      validation: (rule) => rule.required().min(1),
    }),
  ],
});
