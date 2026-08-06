import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/sections/page-header";
import { ContactCTA } from "@/components/sections/contact-cta";
import { SITE } from "@/lib/utils";
import {
  Check,
  Video,
  Plane,
  Rotate3d,
  Clapperboard,
  Smartphone,
  Heart,
  Mic,
  Camera,
  ArrowUpRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Videózás & forgatás — rendezvény, céges, drón, 360°",
  description:
    "Rendezvényvideó, aftermovie, céges bemutatkozó film, esküvői videó, drón- és 360°-felvétel, reklám- és közösségimédia-tartalom. Operatőr, több kamerás forgatás, kész vágás — Szombathely, Vas vármegye, országosan.",
  alternates: { canonical: `${SITE.url}/szolgaltatasok/video-forgatas` },
  keywords: [
    "videós",
    "rendezvényvideó",
    "aftermovie",
    "céges videó",
    "esküvői videós",
    "drónvideó",
    "360 fokos videó",
    "operatőr",
    "reklámfilm",
    "termékvideó",
    "videó forgatás Szombathely",
  ],
};

const groups = [
  {
    title: "Rendezvény & céges",
    icon: Clapperboard,
    items: [
      { icon: Video, title: "Rendezvényvideó & aftermovie", desc: "Konferencia, gála, fesztivál, céges nap — a hangulat összefoglalva 1–3 percben, vagy teljes dokumentáció." },
      { icon: Camera, title: "Több kamerás forgatás", desc: "Két-három kameraállás, hogy a színpad, a közönség és a részletek is meglegyenek. Nem marad ki a pillanat." },
      { icon: Mic, title: "Interjú & riport", desc: "Ügyfélvélemény, vezetői interjú, sajtóanyag — külön mikroporttal, tiszta hanggal." },
      { icon: Clapperboard, title: "Céges bemutatkozó film", desc: "Ki vagytok, mit csináltok, miért veletek — imázsfilm, ami eladja a céget a weboldalon és a tárgyalóban." },
    ],
  },
  {
    title: "Drón & 360°",
    icon: Plane,
    items: [
      { icon: Plane, title: "Drónvideó & légifotó", desc: "Légi felvétel a telephelyről, az ingatlanról, az eseményről — ami egyszerűen máshogy néz ki fentről." },
      { icon: Rotate3d, title: "360° / VR videó", desc: "Körbenézhető felvétel eseményről vagy térről, ami weboldalba és közösségi médiába is beágyazható." },
      { icon: Rotate3d, title: "Virtuális séta", desc: "Ingatlan, üzlet, szálláshely bejárható bemutatása — hogy a látogató elmenjen a helyszínre, mielőtt elmegy." },
    ],
  },
  {
    title: "Reklám & közösségi média",
    icon: Smartphone,
    items: [
      { icon: Clapperboard, title: "Reklámfilm & termékvideó", desc: "Rövid, célra tartott videó a hirdetéseidhez és a weboldalad főoldalára." },
      { icon: Smartphone, title: "Reels / TikTok / Shorts", desc: "Vertikális, feliratozott rövidvideók — sorozatban gyártva, havidíjas csomagban is." },
      { icon: Video, title: "Hirdetési kreatívok", desc: "Ugyanabból a forgatásból több vágás A/B-teszthez. A kampányt is mi visszük, ha kéred." },
    ],
  },
  {
    title: "Esküvő & családi",
    icon: Heart,
    items: [
      { icon: Heart, title: "Esküvői videó", desc: "Az előkészülettől a buliig. Highlight-videó a közösségi médiára és hosszabb változat magatoknak." },
      { icon: Video, title: "Kisfilm & évfordulós videó", desc: "Eljegyzés, évforduló, keresztelő, családi esemény — visszanézhető formában." },
      { icon: Plane, title: "Drónos esküvői felvétel", desc: "Légi felvétel a helyszínről és a ceremóniáról, ha a helyszín engedi." },
    ],
  },
];

const included = [
  "Előzetes egyeztetés: mi a cél, mi a fontos, ki a közönség",
  "Profi kamera- és hangtechnika, saját világítás",
  "Operatőr a helyszínen (nagyobb eseménynél több fő)",
  "Színkorrekció és hangkeverés az utómunkában",
  "Jogtiszta háttérzene",
  "Több változat: hosszú vágás + rövid, közösségi médiára szabott verzió",
  "Vertikális (9:16) újravágás a Reels/TikTok felületekre",
  "Feliratozás, ha kell",
];

export default function VideoForgatasPage() {
  return (
    <>
      <PageHeader
        eyebrow="Videó & tartalom"
        title="Videózás & forgatás"
        subtitle="Rendezvény, céges anyag, esküvő, drón és 360° — a forgatástól a kész vágásig, egy csapattól."
      />

      <section className="py-16 bg-surface">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3">
              <Video className="size-6 text-neutral-300" />
              <h2 className="font-display text-2xl font-bold text-white">Minden, ami mozgókép</h2>
            </div>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
              A videózás nálunk nem kiegészítő szolgáltatás, hanem önálló terület: van
              technikánk, operatőrünk és utómunka-kapacitásunk hozzá. Attól, hogy weboldalt is
              építünk, még ugyanúgy kijövünk egy rendezvényre forgatni — sőt, ez éppen az előny:
              a kész videó rögtön ott is landol, ahol dolgozik. A weboldaladon, a hirdetésedben,
              a közösségi médiádban.
            </p>
          </div>
        </div>
      </section>

      {groups.map((g, gi) => {
        const GroupIcon = g.icon;
        return (
          <section key={g.title} className={gi % 2 === 0 ? "py-16 bg-base" : "py-16 bg-surface"}>
            <div className="max-w-6xl mx-auto px-4">
              <div className="flex items-center gap-3 mb-8">
                <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                  <GroupIcon className="size-5 text-neutral-300" />
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white">{g.title}</h2>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {g.items.map((s) => {
                  const Icon = s.icon;
                  return (
                    <div
                      key={s.title}
                      className="rounded-2xl border border-white/10 bg-panel p-6 transition hover:border-white/15"
                    >
                      <Icon className="size-6 text-neutral-300 mb-3" />
                      <h3 className="font-display text-lg font-bold text-white mb-1">{s.title}</h3>
                      <p className="text-sm text-neutral-400">{s.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* Maczkó Fotó lehatárolás — a látogatónak tudnia kell, hol végződünk mi. */}
      <section className="py-16 bg-base">
        <div className="max-w-3xl mx-auto px-4">
          <div className="rounded-2xl border border-white/10 bg-panel p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3">
              <Camera className="size-6 text-neutral-300" />
              <h2 className="font-display text-2xl font-bold text-white">És ha fotó is kell?</h2>
            </div>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-4">
              A mozgókép a miénk, az állókép a partnerünké. A fotós munkát — esküvői, családi,
              céges és termékfotózást — a <strong className="text-white">Maczkó Fotó</strong> viszi.
              Ha mindkettő kell, elég egy helyre szólnod: összehangoljuk a két stábot, hogy ne
              lógjanak egymás képébe a helyszínen.
            </p>
            <Link
              href="/partnerek"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 hover:text-neutral-300 transition"
            >
              Partnereink <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient text-center mb-10">
            Mi van benne?
          </h2>
          <ul className="space-y-3">
            {included.map((it) => (
              <li key={it} className="flex items-start gap-3 rounded-xl border border-white/5 bg-panel p-4">
                <Check className="size-5 text-neutral-300 flex-shrink-0 mt-0.5" />
                <span className="text-neutral-200">{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-base">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient text-center mb-4">
            Őszintén
          </h2>
          <p className="text-center text-neutral-400 mb-10">
            A forgatás sok mindentől függ, amit nem mi irányítunk. Ezt vállaljuk — és ezt nem:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
              <h3 className="font-bold text-emerald-400 mb-3">Amit ígérünk</h3>
              <ul className="space-y-2 text-sm text-neutral-300">
                <li className="flex gap-2"><Check className="size-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Előre egyeztetett forgatókönyv és időbeosztás</li>
                <li className="flex gap-2"><Check className="size-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Tartalék technika — akkumulátor, kártya, mikroport</li>
                <li className="flex gap-2"><Check className="size-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Fix vállalt szállítási határidő az utómunkára</li>
                <li className="flex gap-2"><Check className="size-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Egy körös javítási lehetőség a vágáson</li>
                <li className="flex gap-2"><Check className="size-4 text-emerald-400 flex-shrink-0 mt-0.5" /> Jogtiszta zene, tiszta felhasználási feltételek</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-red-500/20 bg-red-500/5 p-6">
              <h3 className="font-bold text-red-400 mb-3">Amit NEM ígérünk</h3>
              <ul className="space-y-2 text-sm text-neutral-300">
                <li>• Drónozást ott, ahol jogszabály vagy időjárás tiltja</li>
                <li>• Kész anyagot másnapra (a jó vágás időbe telik)</li>
                <li>• Csodát rossz fényviszonyokból, ha nincs mit világítani</li>
                <li>• Korlátlan újravágást — egy javítási kör benne van, a többi óradíjas</li>
                <li>• Garantált nézettséget, ha nincs mögötte hirdetés</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA heading="Mit forgassunk le?" />
    </>
  );
}
