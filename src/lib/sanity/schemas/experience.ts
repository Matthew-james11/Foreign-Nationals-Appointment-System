import { defineField, defineType } from "sanity";

export const occasionSchema = defineType({
  name: "occasion",
  title: "Occasion Block",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "locale", type: "string" }),
    defineField({ name: "title", type: "string" }),
    defineField({ name: "description", type: "text" }),
    defineField({ name: "highlights", type: "array", of: [{ type: "string" }] }),
  ],
});

export const nearbySpotSchema = defineType({
  name: "nearbySpot",
  title: "Nearby Spot",
  type: "document",
  fields: [
    defineField({ name: "slug", type: "slug", options: { source: "name" } }),
    defineField({ name: "locale", type: "string" }),
    defineField({ name: "name", type: "string" }),
    defineField({ name: "walkTime", type: "string" }),
    defineField({ name: "description", type: "text" }),
    defineField({ name: "pairingTip", type: "string" }),
  ],
});

export const routeGuideSchema = defineType({
  name: "routeGuide",
  title: "Route Guide",
  type: "document",
  fields: [
    defineField({ name: "locale", type: "string" }),
    defineField({ name: "exit", type: "string" }),
    defineField({ name: "duration", type: "string" }),
    defineField({ name: "summary", type: "text" }),
    defineField({ name: "mapUrl", type: "url" }),
    defineField({
      name: "steps",
      type: "array",
      of: [{
        type: "object",
        fields: [
          defineField({ name: "title", type: "string" }),
          defineField({ name: "detail", type: "text" }),
        ],
      }],
    }),
  ],
});

export const reviewSnippetSchema = defineType({
  name: "reviewSnippet",
  title: "Review Snippet",
  type: "document",
  fields: [
    defineField({ name: "locale", type: "string" }),
    defineField({ name: "platform", type: "string" }),
    defineField({ name: "rating", type: "string" }),
    defineField({ name: "quote", type: "text" }),
    defineField({ name: "reviewer", type: "string" }),
  ],
});
