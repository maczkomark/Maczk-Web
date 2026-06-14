import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  author: string;
  tags: string[];
  cover?: string;
};

export type Post = PostMeta & { html: string };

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
    author: data.author ?? "Maczkó Márk",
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
  return readSlugs()
    .map((slug) => {
      const p = parse(slug);
      return p ? toMeta(slug, p.data) : null;
    })
    .filter((x): x is PostMeta => x !== null && isPublished(x.date))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  const p = parse(slug);
  if (!p) return null;
  const html = marked.parse(p.content, { async: false }) as string;
  return { ...toMeta(slug, p.data), html };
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
