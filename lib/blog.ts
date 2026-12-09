import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

// A Web Manager SEO blog-robotjának cikkei (2026-12-09). A `scripts/fetch-blog-robot.mjs`
// menti le ide (óránként egy GitHub-folyamat), az oldal építéskor ebből készít statikus
// oldalt — így a keresők kész HTML-t látnak. Ha a fájl hiányzik, csak a .md posztok látszanak.
const ROBOT_FAJL = path.join(process.cwd(), "content", "blog-robot.json");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author: string;
  tags: string[];
  cover?: string;
  /** "robot": a Web Manager blog-robotja írta (HTML-ben érkezik, saját strukturált adattal). */
  forras?: "md" | "robot";
};

export type Post = PostMeta & { html: string; jsonld?: string; metaCim?: string };

type RobotCikk = {
  slug: string; cim: string; kivonat?: string | null; meta_cim?: string | null; meta_leiras?: string | null;
  html: string; jsonld?: string | null; megjelent?: string | null; frissitve?: string | null;
};

/** ÉÉÉÉ-HH-NN Budapest szerint (a cikk ISO-időbélyegéből). */
function budapestiNap(iso?: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("sv-SE", { timeZone: "Europe/Budapest" });
}

function robotCikkek(): RobotCikk[] {
  try {
    if (!fs.existsSync(ROBOT_FAJL)) return [];
    const j = JSON.parse(fs.readFileSync(ROBOT_FAJL, "utf8"));
    return (Array.isArray(j?.cikkek) ? j.cikkek : [])
      .filter((c: any) => c && /^[a-z0-9-]+$/.test(String(c.slug ?? "")) && c.cim && c.html);
  } catch {
    return [];
  }
}

function robotMeta(c: RobotCikk): PostMeta {
  return {
    slug: c.slug,
    title: c.cim,
    date: budapestiNap(c.megjelent || c.frissitve),
    excerpt: c.meta_leiras || c.kivonat || "",
    author: "MM Digital",
    tags: [],
    cover: "/og.png",
    forras: "robot",
  };
}

function readSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

function parse(slug: string): { data: any; content: string } | null {
  const file = path.join(BLOG_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  return matter(raw);
}

function toMeta(slug: string, data: any): PostMeta {
  return {
    slug,
    title: data.title ?? slug,
    date: data.date ?? "",
    excerpt: data.excerpt ?? "",
    author: data.author ?? "MM Digital",
    tags: Array.isArray(data.tags) ? data.tags : [],
    cover: data.cover,
  };
}

// Időzített publikálás: csak az a poszt jelenik meg, aminek a dátuma már elérkezett
// (a mai napon vagy korábban). A jövőbeli dátumú posztok sehol nem látszanak —
// így előre megírhatod és beidőzítheted őket.
function todayYMD(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function isPublished(date: string): boolean {
  if (!date) return true;
  return date <= todayYMD();
}

export function getAllPosts(): PostMeta[] {
  const md = readSlugs()
    .map((slug) => {
      const p = parse(slug);
      return p ? toMeta(slug, p.data) : null;
    })
    .filter((x): x is PostMeta => x !== null);
  // Azonos rövid névnél a kézzel írt .md poszt nyer
  const mdSlugok = new Set(md.map((p) => p.slug));
  const robot = robotCikkek().filter((c) => !mdSlugok.has(c.slug)).map(robotMeta);
  return [...md, ...robot]
    .filter((x) => isPublished(x.date))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  const p = parse(slug);
  if (p) {
    const html = marked.parse(p.content, { async: false }) as string;
    return { ...toMeta(slug, p.data), html, forras: "md" };
  }
  const c = robotCikkek().find((x) => x.slug === slug);
  if (!c) return null;
  return { ...robotMeta(c), html: c.html, jsonld: c.jsonld || undefined, metaCim: c.meta_cim || undefined };
}

export function getAllSlugs(): string[] {
  // Csak a már publikált posztok kapnak statikus oldalt (éles buildben).
  return getAllPosts().map((p) => p.slug);
}

export function formatDate(date: string): string {
  if (!date) return "";
  try {
    return new Date(date).toLocaleDateString("hu-HU", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return date;
  }
}
