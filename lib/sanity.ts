import { createClient } from "next-sanity";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "demo-project",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-01-01",
  useCdn: true,
  token: process.env.SANITY_API_READ_TOKEN
});

export const sanityEnabled = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);
