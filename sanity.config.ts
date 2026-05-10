import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { schemaTypes } from "./src/lib/sanity/schemas";

export default defineConfig({
  name: "default",
  title: "Oh!MeaL Hongdae CMS",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "demo-project",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
