import type { MetadataRoute } from "next";
import { SITE, NAV, SERVICES } from "@/lib/utils";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = SITE.url.replace(/\/$/, "");
  const main = NAV.map((n) => ({
    url: `${base}${n.href}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: n.href === "/" ? 1.0 : 0.8,
  }));
  const services = SERVICES.map((s) => ({
    url: `${base}/szolgaltatasok/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  const posts = getAllPosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: p.date ? new Date(p.date) : now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  // Egyéb publikus oldalak, amelyek nincsenek a fő menüben.
  const extra = ["/adatvedelem"].map((href) => ({
    url: `${base}${href}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));
  return [...main, ...services, ...posts, ...extra];
}
