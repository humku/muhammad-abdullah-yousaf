import type { MetadataRoute } from "next";
import { site } from "@/components/site/studio";

/** Open to every crawler, including the ones behind ChatGPT, Claude, Perplexity and Google's AI answers. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` };
}
