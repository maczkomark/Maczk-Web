import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "MM Digital",
  /** Az alapító — kizárólag a /rolunk oldal alapító-blokkjában jelenítjük meg. */
  founder: "Maczkó Márk",
  tagline: "Weboldal, videó, hirdetés és AI — egy csapattól.",
  description:
    "Az MM Digital digitális csapat vállalkozásoknak: weboldalt és webáruházat építünk, megtaláltatunk a Google-ben és az AI-keresőkben, hirdetünk helyetted, rendezvényt és céges anyagot videózunk (drón, 360°), és automatizáljuk az ismétlődő munkát. Szombathely és Vas vármegye — országosan online.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mmdigital.hu",
  email: "info@maczkoweb.hu",
  phone: "+36 20 408 7765",
  city: "Szombathely",
  region: "Vas vármegye",
  country: "Magyarország",
};

/**
 * Négy pillér — az ernyő-küldetés ("segítünk a cégeknek digitálisan
 * növekedni és integrálni az AI-t") lebontása.
 *
 * Az `accent` kulcsok végig a projektben ugyanazt a négy színcsatornát
 * jelentik (lásd globals.css): brand = kék, reach = cián/teal,
 * video = ibolya/magenta, ai = indigó.
 */
export const PILLARS = [
  {
    id: "jelenlet",
    num: "01",
    title: "Weboldal & webáruház",
    tagline: "Megépítjük",
    short: "Gyors, mobilbarát oldal és webshop, ami nemcsak szép — hanem érdeklődőt és vásárlót hoz.",
    accent: "brand", // kék
    services: ["weboldal-keszites", "webaruhaz"],
  },
  {
    id: "lathatosag",
    num: "02",
    title: "SEO, GEO & hirdetés",
    tagline: "Megtaláltatunk",
    short: "Google-keresés, AI-keresők (ChatGPT, Gemini), Google Cégprofil és Google/Meta hirdetések — hogy rád találjanak.",
    accent: "reach", // cián / teal
    services: ["seo", "geo-lathatosag", "hirdetes"],
  },
  {
    id: "video",
    num: "03",
    title: "Videó & tartalom",
    tagline: "Megmutatjuk",
    short: "Rendezvény- és céges videó, drón- és 360°-felvétel, reklám- és közösségimédia-tartalom — forgatástól a kész vágásig.",
    accent: "video", // ibolya / magenta
    services: ["video-forgatas"],
  },
  {
    id: "ai",
    num: "04",
    title: "AI & automatizálás",
    tagline: "Automatizáljuk",
    short: "Beüzemelt automatizálások és AI-betanítás — az ismétlődő munkát a gép végzi, ti a szakmátokra koncentráltok.",
    accent: "ai", // indigó
    services: ["ai-automatizalas"],
  },
] as const;

export const NAV = [
  { href: "/", label: "Főoldal" },
  { href: "/szolgaltatasok", label: "Szolgáltatások" },
  { href: "/arkalkulator", label: "Árkalkulátor" },
  { href: "/munkaink", label: "Munkáink" },
  { href: "/partnerek", label: "Partnereink" },
  { href: "/folyamat", label: "Folyamat" },
  { href: "/rolunk", label: "Rólunk" },
  { href: "/blog", label: "Blog" },
  { href: "/gyik", label: "GYIK" },
  { href: "/kapcsolat", label: "Kapcsolat" },
];

/**
 * Partnerek — külön cégek/márkák, amikkel együtt dolgozunk. Szándékosan
 * elkülönül a portfóliótól: a portfólió elkészült munka, ez tartós kapcsolat.
 */
export const PARTNERS = [
  {
    name: "Maczkó Fotó",
    url: "https://maczkofoto.hu",
    role: "Fotózás",
    short:
      "Esküvői, családi és céges fotózás. Ha a projekthez állókép is kell, a fotós munkát a Maczkó Fotó viszi — a videó és az utómunka nálunk marad.",
    handles: ["Esküvői fotózás", "Családi és portréfotózás", "Céges és termékfotó", "Helyszíni fotózás weboldalhoz"],
    accent: "video",
  },
  {
    name: "Multipro Group",
    url: "https://multiprogroup.hu",
    role: "Rendezvények",
    short:
      "Rendezvényszervező partnerünk. Ha náluk forgatás kell, minket hívnak — így a technikai lebonyolítás és a videós anyag egy kézben marad.",
    handles: ["Rendezvényszervezés", "Helyszíni lebonyolítás", "Közös rendezvényvideós munkák"],
    accent: "brand",
  },
];

export const SERVICES = [
  {
    slug: "weboldal-keszites",
    title: "Weboldal készítés",
    short: "Egyedi, gyors, SEO-barát weboldalak vállalkozásoknak.",
    keywords: "weboldal készítés, weboldalkészítő, webfejlesztés, prémium weboldal",
    pillar: "jelenlet",
    accent: "brand",
  },
  {
    slug: "webaruhaz",
    title: "Webáruház készítés",
    short: "Online értékesítés Stripe, Barion, készletkezelés és blog integrációval.",
    keywords: "webáruház készítés, online bolt, e-commerce fejlesztés",
    pillar: "jelenlet",
    accent: "brand",
  },
  {
    slug: "seo",
    title: "SEO optimalizálás",
    short: "Technikai és tartalmi SEO — előrébb a Google találatok között.",
    keywords: "SEO szakértő, keresőoptimalizálás, Google ranking",
    pillar: "lathatosag",
    accent: "reach",
  },
  {
    slug: "geo-lathatosag",
    title: "GEO — AI-keresős láthatóság",
    short: "Hogy a céged megjelenjen a ChatGPT/Google AI válaszaiban + Google Cégprofil rendben tartása.",
    keywords: "GEO, generative engine optimization, AI keresőoptimalizálás, Google Cégprofil, helyi láthatóság",
    pillar: "lathatosag",
    accent: "reach",
  },
  {
    slug: "hirdetes",
    title: "Google & Meta hirdetések",
    short: "Célzott Google- és Meta- (Facebook/Instagram) hirdetések — mérhető megtérüléssel, helyi fókusszal.",
    keywords: "Google Ads, Meta Ads, Facebook hirdetés, Instagram hirdetés, PPC, online hirdetés kezelés",
    pillar: "lathatosag",
    accent: "reach",
  },
  {
    slug: "video-forgatas",
    title: "Videózás & forgatás",
    short: "Rendezvény-, céges és esküvői videó, drón- és 360°-felvétel, reklám- és social tartalom — operatőrrel, kész vágással.",
    keywords:
      "videós, rendezvényvideó, céges videó, esküvői videós, drónvideó, 360 fokos videó, operatőr, aftermovie, reklámfilm, videó forgatás Szombathely",
    pillar: "video",
    accent: "video",
  },
  {
    slug: "ai-automatizalas",
    title: "AI-automatizálás & AI-használat",
    short: "Kész, beüzemelt automatizálások (foglalás, e-mail, számla) + AI-betanítás a csapatodnak.",
    keywords: "AI automatizálás, mesterséges intelligencia vállalkozásoknak, folyamatautomatizálás, AI betanítás, AI integráció",
    pillar: "ai",
    accent: "ai",
  },
];
