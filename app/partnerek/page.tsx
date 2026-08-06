import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import { Partners } from "@/components/sections/partners";
import { ContactCTA } from "@/components/sections/contact-cta";
import { SITE } from "@/lib/utils";
import { Camera, Video, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Partnereink — Maczkó Fotó és Multipro Group",
  description:
    "Kikkel dolgozunk együtt: a Maczkó Fotó viszi a fotós munkát, a Multipro Group a rendezvényszervezést. Videó, weboldal és online marketing az MM Digitaltól — egy megkeresésre, összehangolva.",
  alternates: { canonical: `${SITE.url}/partnerek` },
  keywords: ["Maczkó Fotó", "Multipro Group", "partnerek", "esküvői fotós", "rendezvényszervezés", "rendezvényvideós"],
};

/** Ki mit visz — ez a leggyakoribb kérdés, ezért kap külön, táblázatszerű blokkot. */
const split = [
  {
    icon: Video,
    who: "MM Digital",
    tint: "text-purple-400",
    border: "border-purple-400/25",
    bg: "bg-purple-400/[0.06]",
    items: [
      "Minden videó: rendezvény, céges, esküvő",
      "Drón- és 360°-felvétel",
      "Reklám- és közösségimédia-videó",
      "Vágás, utómunka, feliratozás",
      "Weboldal, webáruház, SEO, hirdetés, AI",
    ],
  },
  {
    icon: Camera,
    who: "Maczkó Fotó",
    tint: "text-sky-400",
    border: "border-sky-400/25",
    bg: "bg-sky-400/[0.06]",
    items: [
      "Minden fotó: esküvő, család, portré",
      "Céges és termékfotózás",
      "Helyszíni fotó a weboldalhoz",
      "Képválogatás és retusálás",
    ],
  },
];

export default function PartnerekPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partnereink"
        title="Akikkel együtt dolgozunk"
        subtitle="Egy megkeresés, összehangolt csapatok. Nem küldünk körbe telefonálni — megszervezzük egymás közt."
      />

      <Partners
        heading="A partnereink"
        subheading="Tartós együttműködések, nem alkalmi alvállalkozók. Mindkét irányban ajánljuk egymást, és a helyszínen is összehangoljuk a munkát."
      />

      <section className="py-20 bg-surface border-y border-sky-400/10">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-gradient text-center mb-3">
            Ki mit visz?
          </h2>
          <p className="text-center text-slate-400 mb-10 max-w-2xl mx-auto">
            A legegyszerűbb szabály: <strong className="text-white">ami mozgókép, az az MM Digital</strong>,
            <strong className="text-white"> ami állókép, az a Maczkó Fotó</strong>. Ha mindkettő kell,
            elég egy helyre szólnod.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {split.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.who} className={`rounded-3xl border ${s.border} ${s.bg} p-7`}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                      <Icon className={`size-5 ${s.tint}`} />
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">{s.who}</h3>
                  </div>
                  <ul className="space-y-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className={`mt-1.5 size-1.5 flex-shrink-0 rounded-full ${s.tint.replace("text-", "bg-")}`} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/szolgaltatasok/video-forgatas"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-white transition hover:border-purple-400/40 hover:bg-white/10"
            >
              Nézd meg a videós szolgáltatásainkat <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-base">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
            Partnerek vagyunk, nem versenytársak
          </h2>
          <p className="text-slate-400">
            Ha te is olyan területen dolgozol, ami kiegészíti a miénket — hangtechnika, dekoráció,
            catering, nyomda, rendezvényhelyszín —, szívesen beszélgetünk. Nálunk a partnerség azt
            jelenti, hogy egymást ajánljuk, nem azt, hogy jutalékot számlázunk.
          </p>
        </div>
      </section>

      <ContactCTA heading="Dolgozzunk együtt" />
    </>
  );
}
