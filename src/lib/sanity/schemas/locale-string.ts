import { defineField, defineType } from "sanity";

export const localeString = defineType({
  name: "localeString",
  title: "Localized string",
  type: "object",
  fields: [
    defineField({ name: "ko", type: "string", title: "Korean" }),
    defineField({ name: "en", type: "string", title: "English" }),
    defineField({ name: "ja", type: "string", title: "Japanese" }),
    defineField({ name: "zhCn", type: "string", title: "Chinese (Simplified)" }),
    defineField({ name: "zhTw", type: "string", title: "Chinese (Traditional)" }),
  ],
});
