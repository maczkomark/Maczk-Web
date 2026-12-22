import type { MetadataRoute } from "next";
import { SITE, NAV, SERVICES } from "@/lib/utils";
import { getAllPosts } from "@/lib/blog";

// Az oldal perjeles címeken él (next.config: trailingSlash), ezért a sitemapben is
// perjellel kell állniuk: a perjel nélküli cím 307-tel átirányít, és a Google az
// átirányító címeket nem indexeli („Átirányítással rendelkező oldal”).
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE.url.replace(/\/$/, "");
  const cim = (ut: string) => `${base}${ut.endsWith("/") ? ut : `${ut}/`}`;

  const posts = getAllPosts();
  const datum = (d?: string | null) => {
    const t = d ? new Date(d) : null;
    return t && !Number.isNaN(t.getTime()) ? t : undefined;
  };
  // A blog listaoldala akkor változik, amikor új cikk jelenik meg.
  const legujabb = posts.map((p) => datum(p.date)).filter(Boolean).sort((a, b) => b!.getTime() - a!.getTime())[0];

  // A statikus oldalaknál nem adunk lastmod-ot: a buildidő óránként változna
  // (a blog-robot óránként épít), és a Google az ilyen lastmod-ot figyelmen kívül hagyja.
  const main = NAV.map((n) => ({
    url: cim(n.href),
    ...(n.href === "/blog" && legujabb ? { lastModified: legujabb } : {}),
    changeFrequency: (n.href === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
    priority: n.href === "/" ? 1.0 : 0.8,
  }));
  const services = SERVICES.map((s) => ({
    url: cim(`/szolgaltatasok/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));
  const cikkek = posts.map((p) => ({
    url: cim(`/blog/${p.slug}`),
    ...(datum(p.date) ? { lastModified: datum(p.date)! } : {}),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));
  // Egyéb publikus oldalak, amelyek nincsenek a fő menüben.
  const extra = ["/adatvedelem"].map((href) => ({
    url: cim(href),
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));
  return [...main, ...services, ...cikkek, ...extra];
}
