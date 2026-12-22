"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { motion } from "framer-motion";

const faqs = [
  {
    q: "Mennyibe kerül egy weboldal?",
    a: "Az ár a projekt méretétől és a funkcióktól függ. Minden oldalra egyedi árajánlatot készítünk 24 órán belül egy rövid egyeztetés után — így pontosan azt fizeted, amire szükséged van, sem többet, sem kevesebbet. Az árkalkulátorunkban azonnal láthatsz egy tájékoztató árat.",
  },
  {
    q: "Meg is vehetem az oldalt, vagy csak bérelni lehet?",
    a: "Meg is veheted. Alapból bérlés van: az elkészítés ingyenes, és csak havidíjat fizetsz, hűségidő nélkül. Ha inkább a sajátodnak szeretnéd, egyszeri áron megveheted, és utána csak az üzemeltetési díj marad (domain, tárhely, biztonsági frissítések), amit havonta, negyedévente vagy évente fizethetsz. A megvett oldalon a módosítást és a karbantartást óradíjban számoljuk, minden megkezdett óra után. Mindkét változat pontos árát az árkalkulátorban látod.",
  },
  {
    q: "Mennyi ideig tart az elkészítés?",
    a: "Egy bemutatkozó oldal általában 2–3 hét, egy webáruház 4–8 hét. A pontos határidőt a tervezési fázisban véglegesítjük, és tartjuk is.",
  },
  {
    q: "Magam is tudom majd szerkeszteni az oldalt?",
    a: "Igen — minden oldalhoz egyszerű admin felületet (CMS) adunk, illetve videós oktatást, hogy bátran tudd kezelni. Nem kell programozói tudás.",
  },
  {
    q: "Domain és tárhely benne van az árban?",
    a: "Igen. Bérlésnél a havidíjban benne van a domain, a tárhely és az SSL-tanúsítvány. Ha megveszed az oldalt, ezeket az üzemeltetési díj fedezi.",
  },
  {
    q: "Mi van, ha valami elromlik később?",
    a: "Az átadás után 1 hónap garanciát adunk minden hibára. Ezután havidíjas karbantartási csomag is választható: frissítések, mentések, gyors hibajavítás.",
  },
  {
    q: "Régi oldalt is fel tudtok újítani?",
    a: "Igen. Megnézzük a meglévő oldalt, és javaslatot teszünk vagy a felújításra (gyorsabb, olcsóbb), vagy egy új oldal készítésére (modern stack, sokáig kitart).",
  },
  {
    q: "Hogyan dolgozunk együtt — online vagy személyesen?",
    a: "Mindkettő mehet. Szombathelyen és Vas vármegyében elérhetőek vagyunk személyesen, országosan pedig online (Google Meet/Zoom). A teljes folyamat 100%-ban végigvihető online is.",
  },
  {
    q: "Csak weboldalt készítetek, vagy mást is?",
    a: "Sokkal többet. A céged teljes digitális fejlődésében segítünk: weboldal és webáruház, SEO és AI-keresős láthatóság (GEO), Google Cégprofil, Google és Meta (Facebook/Instagram) hirdetések, videózás és forgatás (rendezvény, céges anyag, esküvő, drón, 360°), valamint AI-automatizálás és AI-betanítás. Tekints ránk a vállalkozásod digitális csapataként.",
  },
  {
    q: "Kikkel fogok dolgozni?",
    a: "Kis, összeszokott csapat vagyunk, és minden projekthez egy felelős kontaktszemélyt rendelünk — vele beszélsz végig, nem kell újra és újra elmagyaráznod a projektet. A háttérben a megfelelő szakember dolgozik az adott feladaton (fejlesztés, hirdetés, AI).",
  },
  {
    q: "Videózni is tudtok, vagy csak weboldalt csináltok?",
    a: "Videózunk is — ez nálunk önálló terület, nem kiegészítés. Rendezvényvideó és aftermovie, céges bemutatkozó film, interjú, esküvői videó, drón- és 360°-felvétel, reklám- és termékvideó, valamint vertikális rövidvideó (Reels, TikTok, Shorts). Operatőrrel megyünk ki, és a kész vágást is mi adjuk. Az előny, hogy a kész anyag rögtön ott landol, ahol dolgozik: a weboldaladon és a hirdetéseidben.",
  },
  {
    q: "Mi a különbség az MM Digital és a Maczkó Fotó között?",
    a: "Egyszerű a szabály: ami mozgókép, az az MM Digital, ami állókép, az a Maczkó Fotó. A Maczkó Fotó a fotós partnerünk — esküvői, családi, céges és termékfotózás. Minden videós munka, az esküvői videót is beleértve, nálunk marad. Ha egy eseményre fotó és videó is kell, elég egy helyre szólnod: összehangoljuk a két stábot, hogy ne lógjanak egymás képébe a helyszínen.",
  },
  {
    q: "Mennyibe kerül egy videó?",
    a: "A videós árakat nem lehet listaárazni, mert a helyszíntől, a forgatási időtől, a kameraállások számától és a vágás hosszától függenek — egy fél napos rendezvény és egy több napos forgatás nem ugyanaz a nagyságrend. Ezért a videós tételek az árkalkulátorban egyedi árazásúak: jelöld be, ami kell, és 24 órán belül küldünk konkrét ajánlatot.",
  },
  {
    q: "Mit jelent az AI-automatizálás egy kis cégnek?",
    a: "Azt, hogy az ismétlődő, időrabló feladatokat a gép végzi: foglalás-visszaigazolás, e-mail-rendezés, számlafeldolgozás, recenzió-kérés. Kész, beüzemelt megoldást adunk — nem tanácsadást vagy prezentációt —, és meg is tanítjuk a csapatodat használni az AI-eszközöket.",
  },
  {
    q: "Mi az a GEO, és miért fontos?",
    a: "A GEO (generative engine optimization) a SEO következő rétege: arra optimalizál, hogy a céged megjelenjen a ChatGPT és a Google AI válaszaiban is, ne csak a klasszikus találati listán. Egyre többen kérdezik az AI-t ajánlásért — érdemes ott is láthatónak lenni.",
  },
  {
    q: "Garantáljátok, hogy első leszek a Google-ben?",
    a: "Senki nem tud ilyet ígérni — ha mégis, hazudik. Amit garantálunk: technikailag tökéletes alapot, releváns kulcsszavakat, gyors oldalt és tartalomstratégiát. Ezekkel a top 10-be kerülni 3–6 hónap, az élre 6–12 — a versenytől függően.",
  },
];

export function Faq() {
  return (
    <section id="gyik" className="py-24 bg-base">
      <div className="max-w-3xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-wider text-neutral-400 mb-4">
            GYIK
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient">Gyakori kérdések</h2>
        </motion.div>
        <Accordion type="single" collapsible className="text-neutral-200">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-base md:text-lg">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
