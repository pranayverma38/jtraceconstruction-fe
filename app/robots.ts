import type { MetadataRoute } from "next";

// Blocks all crawlers while the site is in pre-launch review. Flip `disallow` to "/"-free
// (e.g. remove this rule, or scope it down) once Jonathan/Traci approve going live on Google,
// and also remove the `robots: { index: false, follow: false }` metadata in app/layout.tsx.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
