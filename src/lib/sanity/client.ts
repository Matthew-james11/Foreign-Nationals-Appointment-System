import { createClient } from "@sanity/client";

import { publicEnv } from "@/lib/public-env";

type SanityFetchOptions = {
  query: string;
  params?: Record<string, unknown>;
};

const projectId = publicEnv.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = publicEnv.NEXT_PUBLIC_SANITY_DATASET;
const apiVersion = publicEnv.NEXT_PUBLIC_SANITY_API_VERSION;

export const sanityClient =
  projectId && dataset
    ? createClient({
        projectId,
        dataset,
        apiVersion,
        useCdn: true,
      })
    : null;

export async function sanityFetch<T>({ query, params }: SanityFetchOptions): Promise<T | null> {
  if (!sanityClient) {
    console.warn("[Sanity] Client not initialized, falling back to static content.");
    return null;
  }

  try {
    return await sanityClient.fetch<T>(query, params ?? {});
  } catch (error) {
    console.error("[Sanity] Query failed:", error);
    return null;
  }
}
