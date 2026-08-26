import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Calculator } from "@/components/sections/calculator";
import { ContactCTA } from "@/components/sections/contact-cta";
import { SITE } from "@/lib/utils";
import ARAK from "@/lib/pricing-data.json";

export const metadata: Metadata = {
  title: "Árkalkulátor — állítsd össze a csomagod",
  description:
    "Interaktív árkalkulátor: válaszd ki a weboldal-, marketing- és AI-szolgáltatásokat, és láss azonnal egy tájékoztató árat. Egyedi igény esetén személyre szabott ajánlat.",
  alternates: { canonical: `${SITE.url}/arkalkulator` },
  keywords: ["árkalkulátor", "weboldal ár", "weboldal készítés ár", "árlista", "MM Digital árak"],
};

export default function ArkalkulatorPage() {
  // Az akció szövege is a Web Manager árlistájából jön (építéskor lementve).
  const akcio = ARAK.akcio;
  const reszek = [
    akcio.egyszeriSzazalek > 0 ? `az egyszeri díjakra −${akcio.egyszeriSzazalek}%` : "",
    akcio.haviSzazalek > 0 ? `a havidíjakra −${akcio.haviSzazalek}%` : "",
  ].filter(Boolean);
  const akcioMondat = reszek.length
    ? ` — most ${akcio.cimke.toLowerCase()}: ${reszek.join(", ")} kedvezmény.`
    : ".";

  return (
    <>
      <PageHeader
        eyebrow={reszek.length ? `Árkalkulátor · ${akcio.cimke.toLowerCase()}` : "Árkalkulátor"}
        title="Állítsd össze, mire van szükséged"
        subtitle={`Jelöld be a szolgáltatásokat, és láss azonnal egy tájékoztató árat${akcioMondat} Egy kattintással átküldöd nekünk ajánlatkérésként; egyedi igényre személyre szabott ajánlatot adunk.`}
      />
      <Calculator />
      <ContactCTA heading="Inkább beszéljük meg élőben?" />
    </>
  );
}
