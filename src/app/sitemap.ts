import type { MetadataRoute } from "next";
import { all, menu, pageOf } from "@/components/show/nav";
import { guides, guideUrl } from "@/components/show/guides";
import { services, site } from "@/components/site/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...menu.map(([, href]) => href), "/start", "/about", "/guides", ...guides.map(guideUrl), ...all.map(pageOf), ...services.map((s) => `/services/${s.slug}`)].map((path) => ({ url: site.url + path }));
}
