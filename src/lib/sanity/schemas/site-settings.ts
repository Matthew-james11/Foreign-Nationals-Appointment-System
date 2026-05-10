import { defineField, defineType } from "sanity";

const localeOptions = ["ko", "en", "ja", "zh-cn", "zh-tw"];

const linkFields = [
  defineField({
    name: "label",
    type: "string",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "href",
    type: "string",
    validation: (rule) => rule.required(),
  }),
];

const featureFields = [
  defineField({
    name: "title",
    type: "string",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "description",
    type: "text",
    validation: (rule) => rule.required(),
  }),
];

const seoFields = [
  defineField({
    name: "title",
    type: "string",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "description",
    type: "text",
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "keywords",
    type: "array",
    of: [{ type: "string" }],
    validation: (rule) => rule.required().min(1),
  }),
];

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "locale",
      type: "string",
      options: {
        list: localeOptions,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "settings", type: "object", fields: [
      defineField({ name: "siteName", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "metaTitle", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "metaDescription", type: "text", validation: (rule) => rule.required() }),
      defineField({ name: "ogDescription", type: "text", validation: (rule) => rule.required() }),
      defineField({ name: "reservationPolicy", type: "text", validation: (rule) => rule.required() }),
    ], validation: (rule) => rule.required() }),
    defineField({ name: "hero", type: "object", fields: [
      defineField({ name: "eyebrow", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "headline", type: "string", validation: (rule) => rule.required() }),
      defineField({ name: "body", type: "text", validation: (rule) => rule.required() }),
      defineField({ name: "primaryCta", type: "object", fields: linkFields, validation: (rule) => rule.required() }),
      defineField({ name: "secondaryCta", type: "object", fields: linkFields, validation: (rule) => rule.required() }),
      defineField({ name: "ambientLabel", type: "string", validation: (rule) => rule.required() }),
    ], validation: (rule) => rule.required() }),
    defineField({ name: "highlights", type: "array", of: [{ type: "object", fields: [
      ...featureFields,
    ] }], validation: (rule) => rule.required().min(1) }),
    defineField({ name: "menuIntro", type: "object", fields: featureFields, validation: (rule) => rule.required() }),
    defineField({ name: "occasionIntro", type: "object", fields: featureFields, validation: (rule) => rule.required() }),
    defineField({ name: "nearbyIntro", type: "object", fields: featureFields, validation: (rule) => rule.required() }),
    defineField({ name: "directionsIntro", type: "object", fields: featureFields, validation: (rule) => rule.required() }),
    defineField({
      name: "reviews",
      type: "array",
      of: [{ type: "reference", to: [{ type: "reviewSnippet" }] }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "menuCategories",
      type: "array",
      of: [{ type: "reference", to: [{ type: "menuCategory" }] }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "occasions",
      type: "array",
      of: [{ type: "reference", to: [{ type: "occasion" }] }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "nearbySpots",
      type: "array",
      of: [{ type: "reference", to: [{ type: "nearbySpot" }] }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "routeGuides",
      type: "array",
      of: [{ type: "reference", to: [{ type: "routeGuide" }] }],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "story",
      type: "object",
      fields: [
        defineField({ name: "intro", type: "text", validation: (rule) => rule.required() }),
        defineField({
          name: "sections",
          type: "array",
          of: [{ type: "object", fields: featureFields }],
          validation: (rule) => rule.required().min(1),
        }),
        defineField({
          name: "faqs",
          type: "array",
          of: [{ type: "reference", to: [{ type: "faqItem" }] }],
          validation: (rule) => rule.required().min(1),
        }),
      ],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seo",
      type: "object",
      fields: ["home", "menu", "reservation", "occasions", "nearby", "directions", "story"].map((page) =>
        defineField({
          name: page,
          type: "object",
          fields: seoFields,
          validation: (rule) => rule.required(),
        })
      ),
      validation: (rule) => rule.required(),
    }),
  ],
});
