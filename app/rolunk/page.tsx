import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { About3D } from "@/components/sections/about-3d";
import { Stats } from "@/components/sections/stats";
import { TechStack } from "@/components/sections/tech-stack";
import { ContactCTA } from "@/components/sections/contact-cta";
import { SITE } from "@/lib/utils";
import { Check, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Rólunk — az MM Digital csapata",
  description:
    "Az MM Digital digitális csapat vállalkozásoknak: weboldal, webáruház, Google/Meta hirdetés, kereső- és AI-láthatóság (GEO) és automatizálás egy kézből. Szombathely, Vas vármegye — országosan online.",
  alternates: { canonical: `${SITE.url}/rolunk` },
};

const values = [
  { title: "Egy csapat, egy felelős", desc: "Minden projekthez egy kontaktszemélyt kapsz, aki végigviszi — nem kell újra elmagyaráznod a projektet senkinek." },
  { title: "Teljes digitális lefedettség", desc: "Weboldaltól a hirdetésen át az AI-ig — egy helyen, egy gondolkodással, a céged fejlődésére hangolva." },
  { title: "Mérhető eredmények", desc: "Megtérülés, konverzió, időmegtakarítás, láthatóság — adatokkal dolgozunk, nem érzésre." },
  { title: "Átláthatóság", desc: "Érthető terv, fix árajánlat, rendszeres visszajelzés. Nincsenek meglepetések." },
];

export default function RolunkPage() {
  return (
    <>
      <PageHeader
        eyebrow="Rólunk"
        title="Az MM Digital — a céged digitális csapata"
        subtitle="Weboldal, hirdetés és AI egy kézből. Szombathelyről dolgozunk, országosan online."
      />
      <section className="relative py-16 bg-base">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-lg text-neutral-300 leading-relaxed">
            Abban segítünk, hogy a vállalkozásod belépjen és növekedjen a digitális térben. Ez ma már
            jóval több, mint egy weboldal: hozzátartozik, hogy megtaláljanak a Google-ön és az
            AI-keresőkben, hogy a hirdetéseid valódi érdeklődőket hozzanak, és hogy az ismétlődő
            munkát a gép vegye le a válladról.
          </p>
          <p className="text-neutral-400 leading-relaxed mt-4">
            Kis, összeszokott csapatként dolgozunk: nem küldünk át junior fejlesztőhöz, és nem
            outsource-olunk tengerentúlra. A célunk mindig az, hogy a digitális jelenléted ne dísz
            legyen, hanem <em>üzleti eszköz</em>: ami elad, időt szabadít fel és növeli a céged. A
            technológiát — beleértve az AI-t — lefordítjuk a hétköznapi gyakorlatra.
          </p>
        </div>
      </section>
      <About3D />
      <Stats />
      <section className="relative py-24 bg-base">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient text-center mb-12">
            Mit kapsz, ha velünk dolgozol
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-white/10 bg-panel p-6">
                <Check className="size-5 text-neutral-300 mb-3" />
                <h3 className="font-semibold text-white text-lg mb-1">{v.title}</h3>
                <p className="text-neutral-400 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alapító — a személyes szál egyetlen, dedikált helye az oldalon. */}
      <section className="relative py-20 bg-surface border-y border-white/10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-3xl border border-white/10 bg-panel p-8 md:p-10">
            <div className="flex items-center gap-4 mb-5">
              <span className="inline-flex size-14 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-gradient font-display text-xl font-bold text-white">
                MM
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-neutral-400">Alapító</div>
                <div className="font-display text-xl font-bold text-white">{SITE.founder}</div>
              </div>
            </div>
            <Quote className="size-5 text-neutral-500 mb-2" />
            <p className="text-neutral-300 leading-relaxed">
              „Azért indítottam el az MM Digitalt, mert azt láttam, hogy a kis- és mikrovállalkozások
              vagy túl drága ügynökségekhez kerülnek, vagy magukra maradnak. Mi a kettő között
              vagyunk: érthető nyelven, valós áron, kézzelfogható eredményekkel dolgozunk — és
              mindent egy helyen intézünk, a weboldaltól az AI-automatizálásig."
            </p>
          </div>
        </div>
      </section>

      <TechStack />
      <ContactCTA heading="Beszélgessünk a projektedről" />
    </>
  );
}
