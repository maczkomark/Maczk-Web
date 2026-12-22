import type { MetadataRoute } from "next";
import { SITE } from "@/lib/utils";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/mw-admin"] },
    // A blog RSS-hírfolyamát a Google sitemapként is olvassa — az új cikkeket így hamarabb látja.
    sitemap: [`${SITE.url.replace(/\/$/, "")}/sitemap.xml`, `${SITE.url.replace(/\/$/, "")}/blog/feed.xml`],
  };
}
