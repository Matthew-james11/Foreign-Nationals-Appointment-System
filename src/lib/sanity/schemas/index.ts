import { faqSchema } from "./faq";
import { occasionSchema, nearbySpotSchema, reviewSnippetSchema, routeGuideSchema } from "./experience";
import { localeString } from "./locale-string";
import { menuCategorySchema, menuItemSchema } from "./menu-category";
import { siteSettingsSchema } from "./site-settings";

export const schemaTypes = [
  localeString,
  siteSettingsSchema,
  menuItemSchema,
  menuCategorySchema,
  occasionSchema,
  nearbySpotSchema,
  routeGuideSchema,
  reviewSnippetSchema,
  faqSchema,
];
