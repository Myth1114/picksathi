import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
  dataset: import.meta.env.VITE_SANITY_DATASET || "production",
  apiVersion: "2026-03-01", // Locks API behavior to a fixed date
  useCdn: true, // Fast global CDN for public read queries
});

const builder = createImageUrlBuilder(sanityClient);
export const urlFor = (source) => builder.image(source);
