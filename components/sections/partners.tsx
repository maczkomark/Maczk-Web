"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Camera, PartyPopper, Handshake } from "lucide-react";
import { PARTNERS } from "@/lib/utils";

const ICONS: Record<string, typeof Camera> = {
  "Maczkó Fotó": Camera,
  "Multipro Group": PartyPopper,
};

const ACCENT: Record<string, { ring: string; icon: string; dot: string; glow: string }> = {
  brand: {
    ring: "hover:border-blue-400/40",
    icon: "text-blue-400",
    dot: "bg-blue-400",
    glow: "from-blue-500/12",
  },
  video: {
    ring: "hover:border-purple-400/40",
    icon: "text-purple-400",
    dot: "bg-purple-400",
    glow: "from-purple-500/12",
  },
};

export function Partners({
  heading = "Partnereink",
  subheading = "Nem mindent csinálunk mi — de mindenre van emberünk. Ezekkel a csapatokkal dolgozunk együtt rendszeresen, így neked elég egy helyre szólnod.",
  compact = false,
}: {
  heading?: string;
  subheading?: string;
  compact?: boolean;
}) {
  return (
    <section id="partnerek" className={compact ? "py-20 bg-surface" : "py-16 bg-base"}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/[0.07] px-3 py-1 text-xs uppercase tracking-wider text-sky-300 mb-4">
            <Handshake className="size-3" /> Együttműködés
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-gradient mb-4">{heading}</h2>
          <p className="text-slate-400 text-base">{subheading}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {PARTNERS.map((p, i) => {
            const Icon = ICONS[p.name] ?? Handshake;
            const a = ACCENT[p.accent] ?? ACCENT.brand;
            return (
              <motion.a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.1 }}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel p-7 transition-colors ${a.ring}`}
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${a.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <div className="relative z-10 mb-5 flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <Icon className={`size-5 ${a.icon}`} />
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-wider text-slate-400">
                    {p.role}
                  </span>
                </div>
                <h3 className="relative z-10 font-display text-2xl font-bold text-white mb-2">{p.name}</h3>
                <p className="relative z-10 text-sm text-slate-400 mb-5">{p.short}</p>
                <ul className="relative z-10 mb-6 space-y-1.5">
                  {p.handles.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className={`size-1.5 rounded-full ${a.dot}`} />
                      {h}
                    </li>
                  ))}
                </ul>
                <span className="relative z-10 mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-white">
                  {p.url.replace(/^https?:\/\//, "")}
                  <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
