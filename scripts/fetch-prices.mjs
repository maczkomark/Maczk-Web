// Árlista lementése a Web Managerből építés előtt.
//
// Ez tölti fel a `lib/pricing-data.json` fájlt, amiből a statikus oldal
// felépül — így a kész HTML-ben is benne vannak az árak. Betöltés után az
// oldal újra lekéri ugyanezt a végpontot, tehát a napközbeni módosítás is
// azonnal látszik; ez a fájl a kiindulás és a tartalék.
//
// Ha a manager épp nem elérhető, a meglévő fájl marad — az építés nem áll meg.
//
//   npm run prices     (a build automatikusan futtatja)

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const gyoker = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const celFajl = path.join(gyoker, "lib", "pricing-data.json");

const VEGPONT = process.env.NEXT_PUBLIC_ARAK_ENDPOINT || "https://adminsite.mmdigital.hu/api/arak";

/** Csak akkor cseréljük le a fájlt, ha a válasz tényleg használható. */
function ervenyes(j) {
  return j
    && Array.isArray(j.csomagok) && j.csomagok.length > 0
    && Array.isArray(j.csoportok) && j.csoportok.length > 0
    && Array.isArray(j.ugyfelTipusok) && j.ugyfelTipusok.length > 0
    && Array.isArray(j.ciklusok) && j.ciklusok.length > 0
    && j.akcio && j.hirdetes;
}

const vanKorabbi = fs.existsSync(celFajl);

try {
  const res = await fetch(VEGPONT, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const json = await res.json();
  if (!ervenyes(json)) throw new Error("hiányos válasz");

  fs.mkdirSync(path.dirname(celFajl), { recursive: true });
  fs.writeFileSync(celFajl, JSON.stringify(json, null, 2) + "\n", "utf8");

  const tetelek = json.csoportok.reduce((s, g) => s + g.items.length, 0);
  console.log(
    `Árlista frissítve a Web Managerből: ${json.csomagok.length} csomag, ${tetelek} tétel, ` +
    `akció −${json.akcio.egyszeriSzazalek}% / −${json.akcio.haviSzazalek}%`
  );
} catch (e) {
  const uzenet = e?.message ?? String(e);
  if (vanKorabbi) {
    console.warn(`FIGYELEM: a Web Manager árlistája nem érhető el (${uzenet}).`);
    console.warn("Az építés a korábban lementett árakkal folytatódik:", path.relative(gyoker, celFajl));
  } else {
    console.error(`A Web Manager árlistája nem érhető el (${uzenet}), és nincs korábbi mentés sem.`);
    console.error("Enélkül nincs mit megjeleníteni az árkalkulátorban.");
    process.exit(1);
  }
}
