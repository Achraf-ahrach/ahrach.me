import type { MetadataRoute } from "next";
import { caseStudies } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...caseStudies.map(({ slug }) => ({ url: `${site.url}/work/${slug}` })),
  ];
}
