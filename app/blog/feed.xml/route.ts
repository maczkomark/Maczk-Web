import { getAllPosts } from "@/lib/blog";
import { SITE } from "@/lib/utils";

// RSS-hírfolyam a blogról. A Google sitemapként is elfogadja (a robots.txt hivatkozik rá),
// és gyakrabban olvassa, mint a sitemapet — így az új cikkeket hamarabb megtalálja.
// Minden buildnél újragenerálódik; a blog-robot minden új cikknél buildet indít.
export const dynamic = "force-static";

const xml = (s: string) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function rfc822(nap: string): string {
  const d = nap ? new Date(`${nap.slice(0, 10)}T08:00:00Z`) : new Date();
  return (Number.isNaN(d.getTime()) ? new Date() : d).toUTCString();
}

export function GET() {
  const base = SITE.url.replace(/\/$/, "");
  const posts = getAllPosts();
  const items = posts
    .map((p) => {
      const link = `${base}/blog/${p.slug}/`;
      return `    <item>
      <title>${xml(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <description>${xml(p.excerpt)}</description>
    </item>`;
    })
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MM Digital blog</title>
    <link>${base}/blog/</link>
    <atom:link href="${base}/blog/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Weboldal, online foglalás, Google-láthatóság és hirdetés kisvállalkozásoknak.</description>
    <language>hu</language>
    <lastBuildDate>${posts[0] ? rfc822(posts[0].date) : new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
