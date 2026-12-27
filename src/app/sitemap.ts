import type { MetadataRoute } from "next";
import { services, site } from "@/components/site/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, ...services.map((s) => ({ url: `${site.url}/services/${s.slug}` }))];
}
