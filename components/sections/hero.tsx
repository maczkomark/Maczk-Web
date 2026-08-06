"use client";
import { motion } from "framer-motion";
import { ArrowRight, BadgePercent, Bot, MapPin, Radar, MonitorSmartphone, Video } from "lucide-react";
import Link from "next/link";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Spotlight } from "@/components/ui/spotlight";
import { Meteors } from "@/components/ui/meteors";
import { ShimmerButton } from "@/components/ui/shimmer-button";

/**
 * A hero egyetlen feladata: az első 3 másodpercben legyen egyértelmű,
 * mit csinálunk és kinek. Ezért a H1 konkrét (nem szlogen), és rögtön
 * alatta ott a három szolgáltatási kör, ikonnal, egy sorban olvashatóan.
 */
const WHAT_WE_DO = [
  {
    icon: MonitorSmartphone,
    title: "Weboldal & webáruház",
    desc: "Gyors, mobilbarát oldal, ami érdeklődőt hoz.",
    ring: "group-hover:border-blue-400/50",
    tint: "text-blue-400",
    glow: "from-blue-500/15",
  },
  {
    icon: Radar,
    title: "SEO, GEO & hirdetés",
    desc: "Hogy megtaláljanak — Google-ben és az AI-ban.",
    ring: "group-hover:border-cyan-400/50",
    tint: "text-cyan-400",
    glow: "from-cyan-500/15",
  },
  {
    icon: Video,
    title: "Videó & forgatás",
    desc: "Rendezvény, drón, 360° — operatőrrel, kész vágással.",
    ring: "group-hover:border-purple-400/50",
    tint: "text-purple-400",
    glow: "from-purple-500/15",
  },
  {
    icon: Bot,
    title: "AI & automatizálás",
    desc: "Az ismétlődő munkát a gép csinálja helyettetek.",
    ring: "group-hover:border-indigo-400/50",
    tint: "text-indigo-400",
    glow: "from-indigo-500/15",
  },
];

export function Hero() {
  return (
    <AuroraBackground className="min-h-[100svh]">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#7dd3fc" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <Meteors number={14} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center gap-6 px-4 py-28 text-center md:py-32"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08 }}
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-4 py-1.5 text-sm text-sky-100/90 backdrop-blur-sm"
        >
          <MapPin className="size-3.5 text-sky-400" />
          Digitális csapat vállalkozásoknak · Szombathely és országosan
        </motion.div>

        {/* A tördelés szándékosan kézi: négy szolgáltatásnév automatikus tördeléssel
            csúnyán szakadna szét, és pont a felismerhetőséget rontaná el. */}
        <h1 className="font-display text-[2.5rem] leading-[1.06] font-bold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="block bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
            Weboldal, videó, hirdetés
          </span>
          <span className="mt-1 block text-gradient-brand">és AI — egy csapattól.</span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.16 }}
          className="max-w-2xl text-base text-slate-300/90 md:text-lg"
        >
          Megépítjük az online jelenlétedet, megtaláltatunk a Google-ben és az AI-keresőkben,
          videóra vesszük, ami fontos, és automatizáljuk az ismétlődő munkát — egy partnerrel,
          érthetően, határidőre.
        </motion.p>

        {/* A 3 másodperces üzenet lényege: mit kapsz, egy pillantásra. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24 }}
          className="mt-2 grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {WHAT_WE_DO.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-left backdrop-blur-sm transition-colors ${item.ring}`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${item.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <Icon className={`relative z-10 mb-2.5 size-5 ${item.tint}`} />
                <div className="relative z-10 font-display text-sm font-bold text-white">{item.title}</div>
                <p className="relative z-10 mt-1 text-xs leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
          className="mt-3 flex flex-col gap-3 sm:flex-row"
        >
          <Link href="/kapcsolat">
            <ShimmerButton>
              Ingyenes konzultáció <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
            </ShimmerButton>
          </Link>
          <Link
            href="/arkalkulator"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:border-white/25 hover:bg-white/10"
          >
            Árkalkulátor — nézd meg, mibe kerül
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Link
            href="/arkalkulator"
            className="group inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/[0.08] px-4 py-1.5 text-sm font-medium text-sky-200 transition hover:bg-sky-400/[0.14]"
          >
            <BadgePercent className="size-4" />
            Akár ingyenes weboldal — ha nálunk hostolod
            <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.48 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400"
        >
          <span className="flex items-center gap-2">
            <span className="size-2 animate-pulse rounded-full bg-sky-400" /> Új projekteket fogadunk
          </span>
          <span>24h válaszidő</span>
          <span>PageSpeed 95+</span>
          <span className="hidden sm:inline">Fix ár, fix határidő</span>
        </motion.div>
      </motion.div>
    </AuroraBackground>
  );
}
