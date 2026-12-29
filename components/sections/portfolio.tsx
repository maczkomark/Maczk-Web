"use client";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// A képek az oldalak főoldaláról készültek, ahogy megnyitva látszanak (1440×900, első képernyő) — public/referenciak/.
const projects = [
  {
    title: "Motion Auto",
    desc: "Autóközvetítő oldal — eladó autók, autókeresés és behozatal, árakkal és gyors ajánlatkéréssel.",
    tag: "Autókereskedés",
    img: "/referenciak/motionauto.webp",
    url: "https://motionauto.hu",
  },
  {
    title: "Maxxx Club",
    desc: "Rendezvényhely Szombathelyen — három bérelhető terem 600 főig, saját bulik, galériák és ajánlatkérés 24 órán belüli válasszal.",
    tag: "Rendezvényhely · Terembérlés",
    img: "/referenciak/maxxx.webp",
    url: "https://maxxx.hu",
  },
  {
    title: "Marco's Barberhouse",
    desc: "Barbershop Szombathelyen — árak, borbélyok, munkák, és éjjel-nappal működő online időpontfoglalás az okos naptárunkkal.",
    tag: "Barbershop · Online foglalás",
    img: "/referenciak/marcosbarberhouse.webp",
    url: "https://marcosbarberhouse.hu",
  },
  {
    title: "Domenico Cinque",
    desc: "Olasz tolmács és fordító Budapesten — ötnyelvű oldal (olasz, magyar, angol, spanyol, francia), szolgáltatások és ajánlatkérés.",
    tag: "Tolmács · Ötnyelvű oldal",
    img: "/referenciak/domenicocinque.webp",
    url: "https://domenicocinque.com",
  },
  {
    title: "Maczkó Fotó",
    desc: "Fotós partnerünk oldala — esküvő, rendezvény, buli és sport. Az állóképet ők viszik, a videót mi.",
    tag: "Partner · Fotó",
    img: "/referenciak/maczkofoto.webp",
    url: "https://maczkofoto.hu",
  },
  {
    title: "MM Digital",
    desc: "A saját oldalunk — szolgáltatások, árkalkulátor, blog és ajánlatkérés egy helyen.",
    tag: "Saját oldal",
    img: "/referenciak/mmdigital.webp",
    url: "https://mmdigital.hu",
  },
  {
    title: "Esküszöm",
    desc: "Esküvői weboldal és rendszer pároknak — vendéglista, QR-kódos visszajelzés, ültetésrend, saját oldal minden párnak.",
    tag: "Saját termék",
    img: "/referenciak/eskuszom.webp",
    url: "https://eskuszom.hu",
  },
  {
    title: "Multipro Group",
    desc: "Villanyszerelés, hangosítás és ezermester munkák Szombathelyen — szolgáltatások, folyamat, árajánlatkérés.",
    tag: "Partner · Szolgáltató",
    img: "/referenciak/multiprogroup.webp",
    url: "https://multiprogroup.hu",
  },
];

export function Portfolio({ limit }: { limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects;
  return (
    <section id="portfolio" className="relative py-24 md:py-32 bg-base overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-wider text-neutral-400 mb-4">
            Munkáink
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-gradient mb-4">
            Pár friss projekt
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto">
            Mozgasd a kurzort a kártyák felett — interaktív 3D élmény, és katt az élő oldalra.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
          {list.map((p) => (
            <CardContainer key={p.title} className="inter-var">
              <CardBody className="bg-panel-strong relative group/card hover:shadow-2xl hover:shadow-black/40 border-white/[0.08] hover:border-white/10 w-auto sm:w-[26rem] h-auto rounded-2xl p-6 border backdrop-blur-sm">
                <CardItem translateZ="40" className="text-xs uppercase tracking-wider text-neutral-400">
                  {p.tag}
                </CardItem>
                <CardItem translateZ="50" className="text-2xl font-display font-bold text-white mt-2">
                  {p.title}
                </CardItem>
                <CardItem as="p" translateZ="60" className="text-neutral-400 text-sm max-w-sm mt-2">
                  {p.desc}
                </CardItem>
                <CardItem translateZ="100" className="w-full mt-4">
                  <Image
                    src={p.img}
                    width={1440}
                    height={900}
                    className="h-60 w-full object-cover object-top rounded-xl group-hover/card:shadow-xl"
                    alt={`${p.title} — a főoldal`}
                  />
                </CardItem>
                <div className="flex justify-between items-center mt-6">
                  <CardItem
                    translateZ={20}
                    as="a"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl text-xs font-normal text-neutral-300 hover:text-white inline-flex items-center gap-1"
                  >
                    {p.url.replace(/^https?:\/\//, "")} <ArrowUpRight className="size-3" />
                  </CardItem>
                  <CardItem
                    translateZ={20}
                    as="a"
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl bg-brand-gradient text-white text-xs font-bold"
                  >
                    Megnyitás
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
