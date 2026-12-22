// Árazási adatok — MM Digital.
//
// FONTOS: ez a fájl NEM tartalmaz kézzel írt árakat. Minden ár és minden tétel
// a Web Managerből (adminsite.mmdigital.hu) származik:
//
//   1. Építéskor a `scripts/fetch-prices.mjs` lementi az aktuális árlistát a
//      `lib/pricing-data.json` fájlba — így a kész HTML-ben is benne vannak az
//      árak (kereső, megosztás, JS nélküli böngésző).
//   2. Betöltéskor a `useArak()` újra lekéri ugyanezt, így ha Márk átír egy árat
//      vagy felvesz egy új tételt a managerben, az frissítés után azonnal látszik.
//
// Ha az árat módosítani kell: a Web Manager → Árkalkulátor → beállítások. Ide ne.

"use client";

import { useEffect, useState } from "react";
import ADAT from "./pricing-data.json";

export const ARAK_VEGPONT =
  process.env.NEXT_PUBLIC_ARAK_ENDPOINT || "https://adminsite.mmdigital.hu/api/arak";

// ─────────────────────────────── típusok

export type PriceItem = {
  id: string;
  name: string;
  once?: number;
  monthly?: number;
  hint?: string;
  perUnit?: string;
  maxDiscount?: number;
  custom?: boolean;
};

export type PriceGroup = {
  id: string;
  title: string;
  accent: "brand" | "reach" | "video" | "ai" | "neutral";
  hint?: string;
  items: PriceItem[];
};

export type SocialUnit = {
  id: string; name: string; monthly: number; unit: string; maxDiscount: number; hint?: string;
};

/** A Web Manager /api/arak válaszának alakja. */
export type ArakValasz = {
  verzio: number;
  frissitve?: string;
  csomagok: Array<{
    id: string; name: string; once: number; monthly: number; pages: number; hint?: string;
    /** Havidíj, ha a látogatónak már van saját domainje és tárhelye (most csak a Landingnál). */
    sajatTarhelyHavi?: number;
    /** Megvásárlás: egyszeri vételár (a havidíj többszöröse), és utána a havi üzemeltetési díj. */
    vetel?: number;
    uzemeltetesHavi?: number;
  }>;
  /** A vételár hány havidíj (0 = nem lehet megvenni). */
  vetelHonap?: number;
  extraOldalDij: number;
  oradij: number;
  csoportok: Array<{ id: string; title: string; accent: string; hint?: string; items: PriceItem[] }>;
  ugyfelTipusok: Array<{ id: string; label: string; mult: number }>;
  iparagak: Array<{ id: string; label: string; mult: number }>;
  ciklusok: Array<{ id: string; label: string; discount: number }>;
  social: null | {
    alap: { id: string; name: string; monthly: number; hint?: string };
    egysegek: Array<{ id: string; name: string; monthly: number; unit: string; maxDiscount: number; fullAt?: number }>;
  };
  hirdetes: {
    budzseMax: number; budzseLepes: number; dijSzazalek: number; dijMin: number;
    beallitas: PriceItem | null; cegprofil: PriceItem | null;
  };
  akcio: { cimke: string; egyszeriSzazalek: number; haviSzazalek: number };
};

/** Amit a kalkulátor használ — a fenti válaszból képezve. */
export type Arazas = {
  PACKAGES: (PriceItem & { pages: number; sajatTarhelyHavi?: number; vetel?: number; uzemeltetesHavi?: number })[];
  BUYOUT_MONTHS: number;
  GROUPS: PriceGroup[];
  CLIENT_TYPES: { id: string; label: string; mult: number }[];
  INDUSTRIES: { id: string; label: string; mult: number }[];
  CYCLES: { id: string; label: string; discount: number }[];
  EXTRA_PAGE_PRICE: number;
  HOURLY_RATE: number;
  SOCIAL_BASE: PriceItem;
  SOCIAL_UNITS: SocialUnit[];
  AD_SETUP: PriceItem;
  GBP_SETUP: PriceItem;
  ADS_ONCE: PriceItem[];
  AD_BUDGET_MAX: number;
  AD_BUDGET_STEP: number;
  AD_FEE_RATE: number;
  AD_FEE_MIN: number;
  PROMO_LABEL: string;
  PRICE_FACTOR: number;
  MONTHLY_FACTOR: number;
  adManagementFee: (budget: number) => number;
};

// ─────────────────────────────── átalakítás

const URES_TETEL: PriceItem = { id: "-", name: "—" };

function alakit(a: ArakValasz): Arazas {
  const dijSzazalek = a.hirdetes?.dijSzazalek ?? 0.15;
  const dijMin = a.hirdetes?.dijMin ?? 25000;

  const beallitas = a.hirdetes?.beallitas ?? null;
  const cegprofil = a.hirdetes?.cegprofil ?? null;

  return {
    PACKAGES: a.csomagok.map((p) => ({
      id: p.id, name: p.name, once: p.once || undefined, monthly: p.monthly || undefined,
      pages: p.pages, hint: p.hint,
      sajatTarhelyHavi: p.sajatTarhelyHavi && p.sajatTarhelyHavi > 0 ? p.sajatTarhelyHavi : undefined,
      vetel: p.vetel && p.vetel > 0 ? p.vetel : undefined,
      uzemeltetesHavi: p.vetel && p.vetel > 0 ? (p.uzemeltetesHavi ?? 0) : undefined,
    })),
    BUYOUT_MONTHS: a.vetelHonap ?? 0,
    GROUPS: a.csoportok.map((g) => ({
      id: g.id,
      title: g.title,
      accent: (["brand", "reach", "video", "ai", "neutral"].includes(g.accent)
        ? g.accent : "neutral") as PriceGroup["accent"],
      hint: g.hint,
      items: g.items,
    })),
    CLIENT_TYPES: a.ugyfelTipusok,
    INDUSTRIES: a.iparagak,
    CYCLES: a.ciklusok,
    EXTRA_PAGE_PRICE: a.extraOldalDij,
    HOURLY_RATE: a.oradij,
    SOCIAL_BASE: a.social
      ? { id: a.social.alap.id, name: a.social.alap.name, monthly: a.social.alap.monthly, hint: a.social.alap.hint }
      : { ...URES_TETEL, monthly: 0 },
    SOCIAL_UNITS: (a.social?.egysegek ?? []).map((u) => ({
      id: u.id, name: u.name, monthly: u.monthly, unit: u.unit, maxDiscount: u.maxDiscount,
    })),
    AD_SETUP: beallitas ?? URES_TETEL,
    GBP_SETUP: cegprofil ?? URES_TETEL,
    ADS_ONCE: [beallitas, cegprofil].filter(Boolean) as PriceItem[],
    AD_BUDGET_MAX: a.hirdetes?.budzseMax ?? 1000000,
    AD_BUDGET_STEP: a.hirdetes?.budzseLepes ?? 25000,
    AD_FEE_RATE: dijSzazalek,
    AD_FEE_MIN: dijMin,
    PROMO_LABEL: a.akcio?.cimke ?? "Aktuális akció",
    PRICE_FACTOR: 1 - (a.akcio?.egyszeriSzazalek ?? 0) / 100,
    MONTHLY_FACTOR: 1 - (a.akcio?.haviSzazalek ?? 0) / 100,
    adManagementFee: (budget: number) =>
      budget <= 0 ? 0 : Math.max(dijMin, Math.round((budget * dijSzazalek) / 500) * 500),
  };
}

/** A build idején lementett árlista — ez kerül a statikus HTML-be. */
export const BEEPITETT: Arazas = alakit(ADAT as unknown as ArakValasz);

// ─────────────────────────────── formázás
//
// A kedvezmény-szorzókat modul-szinten tartjuk, mert a `priceLabel`-höz hasonló
// segédfüggvények komponensen kívülről hívják. A `useArak()` frissíti őket,
// mielőtt az új adattal újrarajzolna a felület.

let AKTUALIS_PRICE_FACTOR = BEEPITETT.PRICE_FACTOR;
let AKTUALIS_MONTHLY_FACTOR = BEEPITETT.MONTHLY_FACTOR;

export function formatFt(n: number): string {
  // A négyjegyűt is tagoljuk („5 400 Ft”, ahogy a hirdetésekben) — az Intl hu-HU csak ötjegyűtől tagol
  return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " Ft";
}

/** Akciós egyszeri ár, formázva. */
export function discFt(n: number): string {
  return formatFt(n * AKTUALIS_PRICE_FACTOR);
}

/** Akciós havidíj, formázva. */
export function monthlyFt(n: number): string {
  return formatFt(n * AKTUALIS_MONTHLY_FACTOR);
}

// ─────────────────────────────── mennyiségi kedvezmények

/** Közösségi tartalmakra: 2% / darab, típusonként a saját plafonig. */
export const SOCIAL_STEP_DISCOUNT = 0.02;
export function socialUnitDiscount(qty: number, maxDiscount: number): number {
  return Math.min(Math.max(qty, 0) * SOCIAL_STEP_DISCOUNT, maxDiscount);
}

/** perUnit tételekre (pl. workshop / fő): az 1. fő a kezdő ár, a 2.-tól jár kedvezmény. */
export function perUnitVolumeDiscount(qty: number, maxDiscount: number): number {
  return Math.min(Math.max(qty - 1, 0) * SOCIAL_STEP_DISCOUNT, maxDiscount);
}

// ─────────────────────────────── élő adat

/**
 * A Web Manager aktuális árlistája. Kezdetben a build idején lementett adattal
 * tér vissza (ez van a statikus HTML-ben), majd betöltés után frissül.
 */
export function useArak(): Arazas {
  const [adat, setAdat] = useState<Arazas>(BEEPITETT);

  useEffect(() => {
    let el = true;
    (async () => {
      try {
        const res = await fetch(ARAK_VEGPONT, { cache: "no-store" });
        if (!res.ok) return;
        const json = (await res.json()) as ArakValasz;
        // Csak akkor cseréljük le, ha értelmes választ kaptunk
        if (!Array.isArray(json?.csomagok) || json.csomagok.length === 0) return;
        if (!el) return;
        const uj = alakit(json);
        AKTUALIS_PRICE_FACTOR = uj.PRICE_FACTOR;
        AKTUALIS_MONTHLY_FACTOR = uj.MONTHLY_FACTOR;
        setAdat(uj);
      } catch {
        // Ha a manager épp nem elérhető, marad a build idején lementett árlista.
      }
    })();
    return () => { el = false; };
  }, []);

  return adat;
}
