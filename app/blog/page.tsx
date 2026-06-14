import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import { ContactCTA } from "@/components/sections/contact-cta";
import { SITE } from "@/lib/utils";
import { getAllPosts, formatDate } from "@/lib/blog";
import { ArrowRight, CalendarDays } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — digitalizáció, AI, weboldal és marketing",
  description:
    "Gyakorlati cikkek vállalkozóknak: weboldal, SEO és AI-keresős láthatóság (GEO), Google/Meta hirdetés, automatizálás és digitális növekedés — érthetően.",
  alternates: { canonical: `${SITE.url}/blog` },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Digitalizáció, érthetően"
        subtitle="Gyakorlati cikkek a weboldalról, a kereső- és AI-láthatóságról, a hirdetésről és az automatizálásról — magyar vállalkozóknak."
      />
      <section className="py-16 bg-black">
        <div className="max-w-5xl mx-auto px-4">
          {posts.length === 0 ? (
            <p className="text-center text-neutral-500">Hamarosan érkeznek a cikkek.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {posts.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-neutral-900/40 p-6 hover:border-white/20 transition"
                >
                  <div className="flex items-center gap-2 text-xs text-neutral-500 mb-3">
                    <CalendarDays className="size-3.5" /> {formatDate(p.date)}
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-neutral-400">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-display text-xl font-bold text-white mb-2 group-hover:text-gradient-ai transition">
                    {p.title}
                  </h2>
                  <p className="text-sm text-neutral-400 mb-4 flex-1">{p.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-sm text-emerald-400 group-hover:gap-2 transition-all">
                    Tovább olvasom <ArrowRight className="size-4" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
      <ContactCTA heading="Kérdésed van? Beszéljük meg" />
    </>
  );
}
