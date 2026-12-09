import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCTA } from "@/components/sections/contact-cta";
import { Spotlight } from "@/components/ui/spotlight";
import { SITE } from "@/lib/utils";
import { getAllSlugs, getPostBySlug, formatDate, isPublished } from "@/lib/blog";
import { ArrowLeft, CalendarDays, User } from "lucide-react";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  if (!post) return { title: "Bejegyzés nem található" };
  return {
    title: post.metaCim || post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE.url}/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE.url}/blog/${post.slug}`,
      images: post.cover ? [{ url: post.cover }] : undefined,
      publishedTime: post.date,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post || !isPublished(post.date)) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE.name },
    mainEntityOfPage: `${SITE.url}/blog/${post.slug}`,
    image: post.cover ? `${SITE.url}${post.cover}` : undefined,
  };

  // A blog-robot cikkei saját strukturált adattal jönnek (cikk + GYIK); a „<” már escape-elve van
  const jsonLdSzoveg = post.jsonld || JSON.stringify(jsonLd);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSzoveg }} />
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 bg-base overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#C2C6D0" />
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_70%)] -z-0" />
        <div className="relative max-w-3xl mx-auto px-4">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition mb-6">
            <ArrowLeft className="size-4" /> Vissza a bloghoz
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 mb-4">
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-3.5" /> {formatDate(post.date)}</span>
            <span className="inline-flex items-center gap-1.5"><User className="size-3.5" /> {post.author}</span>
            {post.tags.map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-neutral-400">{t}</span>
            ))}
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold text-gradient">{post.title}</h1>
        </div>
      </section>

      <section className="pb-20 bg-base">
        <article
          className="prose prose-invert prose-neutral max-w-3xl mx-auto px-4
            prose-headings:font-display prose-headings:text-white
            prose-a:text-neutral-300 prose-a:no-underline hover:prose-a:underline
            prose-strong:text-white prose-blockquote:border-white/10 prose-blockquote:text-neutral-300
            prose-li:marker:text-neutral-300"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </section>

      <ContactCTA heading="Segítünk a digitális növekedésben" />
    </>
  );
}
