"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Send, CheckCircle2, Calculator as CalcIcon, Info, Minus, Plus, Megaphone } from "lucide-react";
import {
  useArak,
  socialUnitDiscount,
  perUnitVolumeDiscount,
  formatFt,
  discFt,
  monthlyFt,
  type PriceItem,
  type PriceGroup,
} from "@/lib/pricing";

import { FORM_ENDPOINT, GOTCHA_PROPS } from "@/lib/form";

// A három pillér színcsatornája — ugyanaz, mint a lib/utils.ts `accent` mezőiben.
const ACCENT_DOT: Record<string, string> = {
  brand: "bg-blue-500",
  reach: "bg-blue-500",
  video: "bg-blue-500",
  ai: "bg-blue-500",
  neutral: "bg-neutral-400",
};
const ACCENT_SEL: Record<string, string> = {
  brand: "border-blue-500/60 bg-white/5",
  reach: "border-blue-500/60 bg-white/5",
  video: "border-blue-500/60 bg-white/5",
  ai: "border-blue-500/60 bg-white/5",
  neutral: "border-white/30 bg-white/[0.05]",
};

function priceLabel(it: PriceItem) {
  if (it.custom) return "Egyedi";
  const parts: string[] = [];
  if (it.once) parts.push(discFt(it.once) + (it.perUnit ? ` / ${it.perUnit}` : ""));
  if (it.monthly) parts.push(monthlyFt(it.monthly) + " / hó");
  return parts.join(" + ") || "—";
}

export function Calculator() {
  // Minden ár és minden tétel a Web Managerből jön. Építéskor lementett
  // pillanatképpel indul, betöltés után frissül — így egy managerben átírt ár
  // vagy egy új tétel azonnal megjelenik itt is.
  const {
    PACKAGES, GROUPS, CLIENT_TYPES, INDUSTRIES, CYCLES, EXTRA_PAGE_PRICE,
    SOCIAL_BASE, SOCIAL_UNITS, ADS_ONCE, AD_BUDGET_MAX, AD_BUDGET_STEP,
    AD_FEE_RATE, AD_FEE_MIN, PROMO_LABEL, PRICE_FACTOR, MONTHLY_FACTOR,
    adManagementFee, HOURLY_RATE,
  } = useArak();

  // Bérlési modellben (minden csomag ingyenes elkészítéssel) nincs mit
  // "megvásárolni" — ilyenkor a választó is felesleges. Ha a managerben
  // egyszeri díjat kap egy csomag, a lehetőség magától visszajön.
  const vasarolhato = PACKAGES.some((p) => (p.vetel ?? 0) > 0);

  const [packageId, setPackageId] = useState<string | null>(null);
  const [pkgMode, setPkgMode] = useState<"berles" | "vasarlas">("berles");
  // Már van saját domainje és tárhelye — csak annál a csomagnál számít,
  // amelyiknek a Web Managerben van ilyen ára (most: Landing).
  const [sajatTarhely, setSajatTarhely] = useState(false);
  const [extraPages, setExtraPages] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [qty, setQty] = useState<Record<string, number>>({});
  const [socialBase, setSocialBase] = useState(false);
  const [socialQty, setSocialQty] = useState<Record<string, number>>({});
  const [adBudget, setAdBudget] = useState(0);
  // Az azonosítók a Web Managerből jönnek, ezért nem írjuk be őket kézzel:
  // üresen indulunk, és a lista első eleme az alapértelmezés.
  const [clientTypeId, setClientTypeId] = useState("");
  const [industryId, setIndustryId] = useState("");
  const [cycleId, setCycleId] = useState("");
  const [requestCustom, setRequestCustom] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gotcha, setGotcha] = useState("");
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  // Ha a managerben átnevezik vagy törlik az adott sort, ne szálljon el a lap:
  // ilyenkor a lista első eleme az érvényes választás.
  const clientType = CLIENT_TYPES.find((c) => c.id === clientTypeId) ?? CLIENT_TYPES[0];
  const industry = INDUSTRIES.find((i) => i.id === industryId) ?? INDUSTRIES[0];
  const cycle = CYCLES.find((c) => c.id === cycleId) ?? CYCLES[0];
  const group = (id: string) => GROUPS.find((g) => g.id === id);
  // Amit a managerben új kategóriaként vesz fel Márk, az a megszokott blokkok után jelenik meg.
  const ISMERT_CSOPORTOK = ["addons", "optim", "video", "ai-auto", "ai-train"];
  const tovabbiCsoportok = GROUPS.filter((g) => !ISMERT_CSOPORTOK.includes(g.id));
  const berles = !vasarolhato || pkgMode === "berles";

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const calc = useMemo(() => {
    const pkg = PACKAGES.find((p) => p.id === packageId) || null;
    const allItems = [...GROUPS.flatMap((g) => g.items), ...ADS_ONCE];
    const chosen = allItems.filter((i) => selected.has(i.id));

    let onceSum = 0;
    let monthlySum = 0;
    let hasCustom = false;
    const lines: { name: string; price: string }[] = [];

    // Konstrukció: BÉRLÉS (nálunk hostolsz) → a weboldal ingyenes, csak havidíj.
    // MEGVÁSÁRLÁS (sajátod) → egyszeri vételár, utána csak a havi üzemeltetési díj.
    if (pkg) {
      if (berles) {
        const sajat = sajatTarhely && pkg.sajatTarhelyHavi ? pkg.sajatTarhelyHavi : 0;
        const havi = sajat || pkg.monthly || 0;
        monthlySum += havi;
        lines.push({
          name: sajat
            ? `Csomag: ${pkg.name} (bérlés, saját domainnel és tárhellyel)`
            : `Csomag: ${pkg.name} (bérlés)`,
          price: `Ingyenes weboldal + ${monthlyFt(havi)} / hó`,
        });
      } else if (pkg.vetel) {
        onceSum += pkg.vetel;
        lines.push({ name: `Csomag: ${pkg.name} (megvásárlás)`, price: discFt(pkg.vetel) });
        if (pkg.uzemeltetesHavi) {
          monthlySum += pkg.uzemeltetesHavi;
          lines.push({ name: "Üzemeltetés (domain, tárhely, frissítések)", price: `${monthlyFt(pkg.uzemeltetesHavi)} / hó` });
        }
      } else {
        // Ennél a csomagnál nincs vételár: marad a bérlés
        monthlySum += pkg.monthly || 0;
        lines.push({ name: `Csomag: ${pkg.name} (bérlés)`, price: `Ingyenes weboldal + ${monthlyFt(pkg.monthly || 0)} / hó` });
      }
    }
    if (extraPages > 0) {
      if (!berles) onceSum += extraPages * EXTRA_PAGE_PRICE;
      lines.push({
        name: `Extra aloldal × ${extraPages}`,
        price: berles ? "Ingyenes (bérlésben)" : formatFt(extraPages * EXTRA_PAGE_PRICE),
      });
    }
    chosen.forEach((i) => {
      if (i.custom) {
        hasCustom = true;
        lines.push({ name: i.name, price: "Egyedi" });
        return;
      }
      const q = i.perUnit ? qty[i.id] || 1 : 1;
      const vdisc = i.perUnit && i.maxDiscount ? perUnitVolumeDiscount(q, i.maxDiscount) : 0;
      const unitOnce = (i.once || 0) * (1 - vdisc);
      if (i.once) onceSum += unitOnce * q;
      if (i.monthly) monthlySum += i.monthly;
      const label = i.perUnit
        ? `${i.name} × ${q} ${i.perUnit}${vdisc > 0 ? ` (−${Math.round(vdisc * 100)}%)` : ""}`
        : i.name;
      const priceStr = i.perUnit && i.once ? `${discFt(unitOnce)} / ${i.perUnit}` : priceLabel(i);
      lines.push({ name: label, price: priceStr });
    });

    // Közösségimédia alapdíj (havi, −10%)
    if (socialBase) {
      monthlySum += SOCIAL_BASE.monthly || 0;
      lines.push({ name: SOCIAL_BASE.name, price: monthlyFt(SOCIAL_BASE.monthly || 0) + " / hó" });
    }
    // Social tartalmak: mennyiségi kedvezmény (2%/db, típusonkénti plafonig), a havi −10% HELYETT.
    let socialUnitsAfter = 0;
    let socialUnitsList = 0;
    SOCIAL_UNITS.forEach((u) => {
      const q = socialQty[u.id] || 0;
      if (q > 0) {
        const disc = socialUnitDiscount(q, u.maxDiscount);
        const unit = u.monthly * (1 - disc);
        socialUnitsAfter += unit * q;
        socialUnitsList += u.monthly * q;
        lines.push({
          name: `${u.name} × ${q} / hó${disc > 0 ? ` (−${Math.round(disc * 100)}%)` : ""}`,
          price: formatFt(unit) + " / db",
        });
      }
    });

    // Hirdetéskezelési díj (a büdzsé alapján; a büdzsét a platformnak fizeti, nem nekünk).
    const adFee = adManagementFee(adBudget);
    if (adBudget > 0) {
      lines.push({ name: "Hirdetéskezelés (havi)", price: formatFt(adFee) + " / hó" });
      lines.push({ name: "Hirdetési büdzsé (közvetlenül a platformnak)", price: formatFt(adBudget) + " / hó" });
    }

    const mult = clientType.mult * industry.mult;
    const cyc = 1 - cycle.discount;
    // Akció: egyszeri díjak −20%; rendszeres havidíjak −10%; social tartalmak mennyiségi kedvezménnyel.
    // A hirdetéskezelési díjra nincs külön kedvezmény (büdzsé-alapú).
    const onceList = onceSum * mult;
    const onceTotal = onceList * PRICE_FACTOR;
    const monthlyList = (monthlySum + socialUnitsList) * mult * cyc + adFee;
    const monthlyTotal = (monthlySum * MONTHLY_FACTOR + socialUnitsAfter) * mult * cyc + adFee;
    const needsTalk = hasCustom || requestCustom;

    return { onceTotal, monthlyTotal, onceList, monthlyList, adFee, adBudget, mult, hasCustom, needsTalk, lines };
  }, [packageId, pkgMode, sajatTarhely, extraPages, selected, qty, socialBase, socialQty, adBudget, clientType, industry, cycle, requestCustom]);

  function buildSummary() {
    const rows = calc.lines.map((l) => `• ${l.name} — ${l.price}`).join("\n");
    // Az akció mértéke is a Web Managerből jön, nem beégetve
    const kedvezmenyek = [
      PRICE_FACTOR < 1 ? `az egyszeri díjak −${Math.round((1 - PRICE_FACTOR) * 100)}%` : "",
      MONTHLY_FACTOR < 1 ? `a havidíjak −${Math.round((1 - MONTHLY_FACTOR) * 100)}%` : "",
    ].filter(Boolean);
    const akcioSzoveg = kedvezmenyek.length
      ? `${PROMO_LABEL}: ${kedvezmenyek.join(", ")} kedvezménnyel.`
      : "";
    return [
      "ÁRKALKULÁTOR — ajánlatkérés",
      "",
      "Választott tételek:",
      rows || "• (nincs tétel kiválasztva)",
      "",
      `Ügyfél típus: ${clientType.label} (×${clientType.mult})`,
      `Iparág: ${industry.label} (×${industry.mult})`,
      `Számlázási ciklus: ${cycle.label}${cycle.discount ? ` (−${cycle.discount * 100}%)` : ""}`,
      "",
      akcioSzoveg,
      `Tájékoztató egyszeri díj: ${formatFt(calc.onceTotal)}`,
      `Tájékoztató havidíj (kezeléssel): ${formatFt(calc.monthlyTotal)} / hó`,
      calc.adBudget > 0 ? `Ebből hirdetési büdzsé a platformnak: ${formatFt(calc.adBudget)} / hó` : "",
      calc.needsTalk ? "Megjegyzés: egyedi tétel(ek) — a végleges ár személyes egyeztetés után alakul ki." : "",
      message ? `\nÜgyfél üzenete:\n${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError("A név és az email cím megadása kötelező.");
      return;
    }
    setLoading(true);
    setError(null);
    const payload = {
      name,
      email,
      phone,
      type: requestCustom || calc.hasCustom ? "Egyedi árajánlatkérés (kalkulátor)" : "Árkalkulátor ajánlatkérés",
      message: buildSummary(),
      _gotcha: gotcha,
      _ts: openedAt.current,
    };
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        let msg = "Hiba történt — próbáld újra, vagy írj emailben.";
        try {
          const j = await res.json();
          if (j?.error) msg = j.error;
        } catch {}
        throw new Error(msg);
      }
      setSent(true);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setGotcha("");
    } catch (err: any) {
      setError(err?.message ?? "Ismeretlen hiba.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="relative py-16 md:py-24 bg-base">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Tájékoztató sáv — az árak a Web Managerből frissülnek */}
        <div className="mb-8 rounded-2xl border border-white/10 bg-panel p-5">
          <div className="flex items-start gap-3">
            <Info className="size-5 text-neutral-300 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-neutral-300">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-2 py-0.5 text-[11px] font-bold text-white mr-1.5 align-middle">
                AKÁR INGYENES WEBOLDAL
              </span>
              Állítsd össze, mire van szükséged — a kalkulátor egy <strong>tájékoztató árat</strong> mutat.
              <strong className="text-neutral-300"> Bérlésben a weboldal ingyenes</strong> (csak havidíj, mi hostoljuk).
              {(PRICE_FACTOR < 1 || MONTHLY_FACTOR < 1) && (
                <>
                  {" "}
                  {PROMO_LABEL} is él:
                  {PRICE_FACTOR < 1 && <> egyszeri díjakra −{Math.round((1 - PRICE_FACTOR) * 100)}%</>}
                  {PRICE_FACTOR < 1 && MONTHLY_FACTOR < 1 && ","}
                  {MONTHLY_FACTOR < 1 && <> havidíjakra −{Math.round((1 - MONTHLY_FACTOR) * 100)}%</>}.
                </>
              )}
              {" "}Az árak ÁFA-mentesek.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          {/* BAL: kiválasztás */}
          <div className="space-y-10">
            {/* 1. Alapcsomag */}
            <Block title="1. Alapcsomag" subtitle="Válaszd ki a weboldal alapját (vagy hagyd üresen, ha csak optimalizálás / hirdetés / AI kell).">
              {/* Konstrukció-választó: bérlés (ingyenes weboldal) vagy megvásárlás */}
              <div className={`grid sm:grid-cols-2 gap-3 mb-4 ${vasarolhato ? "" : "hidden"}`}>
                <button
                  type="button"
                  onClick={() => setPkgMode("berles")}
                  className={`text-left rounded-xl border p-4 transition ${
                    berles ? "border-blue-500/60 bg-white/5" : "border-white/10 bg-panel hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-white">Bérlés — ingyenes weboldal</span>
                    {berles && <Check className="size-4 text-neutral-300" />}
                  </div>
                  <p className="text-xs text-neutral-400">A weboldal <strong className="text-neutral-300">ingyenes</strong> — nálunk hostolod, mi tartjuk fenn. Csak a havidíjat fizeted.</p>
                </button>
                <button
                  type="button"
                  onClick={() => setPkgMode("vasarlas")}
                  className={`text-left rounded-xl border p-4 transition ${
                    !berles ? "border-blue-500/60 bg-white/5" : "border-white/10 bg-panel hover:border-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-semibold text-white">Megvásárlás — a tiéd</span>
                    {!berles && <Check className="size-4 text-neutral-300" />}
                  </div>
                  <p className="text-xs text-neutral-400">Egyszeri áron megveszed, az oldal <strong>a tiéd</strong>. Utána csak az üzemeltetés marad (domain, tárhely, frissítések), havonta, negyedévente vagy évente.</p>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                {PACKAGES.map((p) => {
                  const on = packageId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPackageId(on ? null : p.id)}
                      className={`text-left rounded-xl border p-4 transition ${
                        on ? ACCENT_SEL.brand : "border-white/10 bg-panel hover:border-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-display font-bold text-white">{p.name}</span>
                        {on && <Check className="size-4 text-neutral-300" />}
                      </div>
                      <p className="text-xs text-neutral-400 mb-2">{p.hint}</p>
                      <p className="text-sm text-neutral-200">
                        {berles ? (
                          <>
                            <span className="text-neutral-300 font-semibold">Ingyenes</span>{" "}
                            <span className="text-neutral-500">+ {monthlyFt(p.monthly!)}/hó · {p.pages} oldal</span>
                          </>
                        ) : (
                          p.vetel ? (
                            <>
                              {discFt(p.vetel)} <span className="text-neutral-500">egyszeri · {p.pages} oldal</span>
                              <span className="block text-xs text-neutral-500">utána {monthlyFt(p.uzemeltetesHavi || 0)}/hó üzemeltetés</span>
                            </>
                          ) : (
                            <>
                              <span className="text-neutral-300 font-semibold">Csak bérelhető</span>{" "}
                              <span className="text-neutral-500">+ {monthlyFt(p.monthly!)}/hó · {p.pages} oldal</span>
                            </>
                          )
                        )}
                      </p>
                      {berles && p.sajatTarhelyHavi ? (
                        <p className="text-xs text-neutral-400 mt-1">
                          Ha már van domained és tárhelyed: <span className="text-neutral-200 font-semibold">{monthlyFt(p.sajatTarhelyHavi)}/hó</span>
                        </p>
                      ) : null}
                    </button>
                  );
                })}
              </div>
              {(() => {
                const kivalasztott = PACKAGES.find((p) => p.id === packageId);
                if (!berles || !kivalasztott?.sajatTarhelyHavi) return null;
                return (
                  <button
                    type="button"
                    onClick={() => setSajatTarhely((v) => !v)}
                    aria-pressed={sajatTarhely}
                    className={`mt-3 w-full text-left rounded-xl border p-4 transition ${
                      sajatTarhely ? ACCENT_SEL.brand : "border-white/10 bg-panel hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-white">Már van saját domainem és tárhelyem</span>
                      {sajatTarhely && <Check className="size-4 text-neutral-300" />}
                    </div>
                    <p className="text-xs text-neutral-400">
                      Ilyenkor ez a csomag havi{" "}
                      <strong className="text-neutral-200">{monthlyFt(kivalasztott.sajatTarhelyHavi)}</strong>{" "}
                      a {monthlyFt(kivalasztott.monthly || 0)} helyett. A domaint és a tárhelyet továbbra is te fizeted.
                    </p>
                  </button>
                );
              })()}
              {!berles && (
                <p className="mt-3 text-xs text-neutral-400">
                  Ha a megvett oldalon később módosítani kell valamit, vagy karbantartást kérsz: {formatFt(HOURLY_RATE)} minden megkezdett óra.
                  Bérlésnél a kisebb módosítások benne vannak a havidíjban.
                </p>
              )}
              {packageId && (
                <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-panel p-4">
                  <div>
                    <p className="text-sm text-white font-medium">Extra aloldal</p>
                    <p className="text-xs text-neutral-400">
                      {berles ? "Ingyenes (bérlésben)" : `${discFt(EXTRA_PAGE_PRICE)} / aloldal`} (a csomagon felül)
                    </p>
                  </div>
                  <Stepper value={extraPages} onChange={setExtraPages} />
                </div>
              )}
            </Block>

            {/* 2. Kiegészítők */}
            <GroupSection g={group("addons")} number={2} selected={selected} onToggle={toggle} qty={qty} setQty={setQty} />

            {/* 3. Optimalizálás */}
            <GroupSection g={group("optim")} number={3} selected={selected} onToggle={toggle} qty={qty} setQty={setQty} />

            {/* 4. Hirdetések */}
            <Block
              title="4. Google & Meta hirdetések"
              subtitle="A havi hirdetési büdzsét te állítod be (azt közvetlenül a platformnak fizeted). A kezelési díjunk ebből számolódik."
            >
              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                {ADS_ONCE.map((it) => (
                  <ItemCard
                    key={it.id}
                    it={it}
                    accent="reach"
                    on={selected.has(it.id)}
                    onToggle={() => toggle(it.id)}
                    qtyVal={qty[it.id] || 1}
                    onQty={(v) => setQty((h) => ({ ...h, [it.id]: v }))}
                  />
                ))}
              </div>

              <div className="rounded-xl border border-white/10 bg-panel p-5">
                <div className="flex items-center gap-2 mb-1">
                  <Megaphone className="size-4 text-neutral-300" />
                  <span className="text-sm font-medium text-white">Havi hirdetési büdzsé</span>
                </div>
                <p className="text-xs text-neutral-500 mb-4">
                  Ezt az összeget a hirdetésekre szánod, és közvetlenül a Google/Meta felé fizeted — nem nekünk.
                </p>

                <div className="flex items-center justify-between mb-2">
                  <span className="font-display text-xl font-bold text-white tabular-nums">{formatFt(adBudget)}</span>
                  <span className="text-xs text-neutral-400">/ hó</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={AD_BUDGET_MAX}
                  step={AD_BUDGET_STEP}
                  value={adBudget}
                  onChange={(e) => setAdBudget(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                  aria-label="Havi hirdetési büdzsé"
                />
                <div className="flex justify-between text-[11px] text-neutral-600 mt-1">
                  <span>0 Ft</span>
                  <span>{formatFt(AD_BUDGET_MAX)}+</span>
                </div>

                <div className="mt-4 flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                  <div>
                    <p className="text-sm text-white font-medium">Hirdetéskezelési díj</p>
                    <p className="text-[11px] text-neutral-400">a büdzsé {Math.round(AD_FEE_RATE * 100)}%-a, de minimum {formatFt(25000)}</p>
                  </div>
                  <span className="font-display text-lg font-bold text-neutral-400 tabular-nums">
                    {adBudget > 0 ? `${formatFt(calc.adFee)} / hó` : "—"}
                  </span>
                </div>
              </div>
            </Block>

            {/* 5. Videózás & forgatás */}
            <GroupSection g={group("video")} number={5} selected={selected} onToggle={toggle} qty={qty} setQty={setQty} />

            {/* 6. AI-automatizálás */}
            <GroupSection g={group("ai-auto")} number={6} selected={selected} onToggle={toggle} qty={qty} setQty={setQty} />

            {/* 7. AI-betanítás */}
            <GroupSection g={group("ai-train")} number={7} selected={selected} onToggle={toggle} qty={qty} setQty={setQty} />

            {/* A managerben felvett további kategóriák */}
            {tovabbiCsoportok.map((g, i) => (
              <GroupSection key={g.id} g={g} number={7 + i + 1} selected={selected} onToggle={toggle} qty={qty} setQty={setQty} />
            ))}

            {/* 8. Közösségimédia-kezelés */}
            <Block
              title="8. Közösségimédia-kezelés"
              subtitle="Havi tartalomkezelés — minél többet kérsz egy típusból, annál olcsóbb darabonként (2% / db; poszt és story max −40%, reel max −30%)."
            >
              <button
                type="button"
                onClick={() => setSocialBase((v) => !v)}
                className={`w-full text-left rounded-xl border p-4 mb-3 transition ${
                  socialBase ? ACCENT_SEL.reach : "border-white/10 bg-panel hover:border-white/10"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex size-5 flex-shrink-0 items-center justify-center rounded-md border ${
                      socialBase ? "border-transparent bg-blue-500" : "border-white/20"
                    }`}
                  >
                    {socialBase && <Check className="size-3.5 text-black" />}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-medium text-white">{SOCIAL_BASE.name}</span>
                    <span className="block text-xs text-neutral-500 mt-0.5">{SOCIAL_BASE.hint}</span>
                  </span>
                  <span className="text-xs text-neutral-300 whitespace-nowrap">{monthlyFt(SOCIAL_BASE.monthly || 0)} / hó</span>
                </div>
              </button>

              <div className="grid sm:grid-cols-3 gap-3">
                {SOCIAL_UNITS.map((u) => {
                  const q = socialQty[u.id] || 0;
                  const disc = socialUnitDiscount(q, u.maxDiscount);
                  const unit = u.monthly * (1 - disc);
                  return (
                    <div
                      key={u.id}
                      className={`rounded-xl border p-4 transition ${
                        q > 0 ? ACCENT_SEL.reach : "border-white/10 bg-panel"
                      }`}
                    >
                      <p className="text-sm font-medium text-white">{u.name}</p>
                      <p className="text-xs mt-0.5">
                        {disc > 0 ? (
                          <>
                            <span className="text-neutral-500 line-through">{formatFt(u.monthly)}</span>{" "}
                            <span className="text-neutral-300 font-medium">{formatFt(unit)}</span>
                            <span className="text-neutral-500"> / {u.unit}</span>
                          </>
                        ) : (
                          <span className="text-neutral-400">{formatFt(u.monthly)} / {u.unit}</span>
                        )}
                      </p>
                      <p className="text-[11px] mt-0.5 mb-3">
                        {disc > 0 ? (
                          <span className="text-neutral-300">
                            −{Math.round(disc * 100)}% mennyiségi kedvezmény
                            {disc >= u.maxDiscount ? " (max)" : ""}
                          </span>
                        ) : (
                          <span className="text-neutral-500">2% / db, max {Math.round(u.maxDiscount * 100)}%</span>
                        )}
                      </p>
                      <Stepper value={q} onChange={(v) => setSocialQty((s) => ({ ...s, [u.id]: v }))} />
                    </div>
                  );
                })}
              </div>
            </Block>

            {/* 8. Rólad */}
            <Block title="9. Rólad" subtitle="Az ügyfél típusa, iparága és a számlázási ciklus befolyásolja a végösszeget.">
              <div className="grid sm:grid-cols-3 gap-4">
                <Select label="Ügyfél típus" value={clientType.id} onChange={setClientTypeId} options={CLIENT_TYPES} />
                <Select label="Iparág" value={industry.id} onChange={setIndustryId} options={INDUSTRIES} />
                <Select
                  label="Számlázási ciklus (bérlés)"
                  value={cycle.id}
                  onChange={setCycleId}
                  options={CYCLES.map((c) => ({ id: c.id, label: c.discount ? `${c.label} (−${c.discount * 100}%)` : c.label }))}
                />
              </div>
            </Block>
          </div>

          {/* JOBB: összegző + kapcsolat (sticky) */}
          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-[#141416] to-[#141416]/60 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <CalcIcon className="size-5 text-neutral-300" />
                  <h3 className="font-display text-lg font-bold text-white">Tájékoztató ár</h3>
                </div>
                <span className="rounded-full bg-brand-gradient px-2.5 py-1 text-[11px] font-bold text-white">
                  AKCIÓ
                </span>
              </div>

              <div className="space-y-3 mb-4">
                <Row
                  label="Egyszeri díj"
                  value={formatFt(calc.onceTotal)}
                  original={calc.onceList > calc.onceTotal ? formatFt(calc.onceList) : undefined}
                  big
                />
                <Row
                  label="Havidíj"
                  value={`${formatFt(calc.monthlyTotal)} / hó`}
                  original={calc.monthlyList > calc.monthlyTotal ? formatFt(calc.monthlyList) : undefined}
                  big
                />
                {calc.adBudget > 0 && (
                  <Row label="+ hirdetési büdzsé (platformnak)" value={`${formatFt(calc.adBudget)} / hó`} />
                )}
                {cycle.discount > 0 && calc.monthlyTotal > 0 && (
                  <Row
                    label={cycle.id === "eves" ? "Éves szinten" : "Negyedévente"}
                    value={formatFt(calc.monthlyTotal * (cycle.id === "eves" ? 12 : 3))}
                  />
                )}
              </div>

              <p className="text-xs text-neutral-500 mb-4">
                {(PRICE_FACTOR < 1 || MONTHLY_FACTOR < 1) && (
                  <>
                    {PROMO_LABEL}:{" "}
                    {PRICE_FACTOR < 1 && (
                      <span className="text-neutral-300 font-medium">
                        egyszeri díjak −{Math.round((1 - PRICE_FACTOR) * 100)}%
                      </span>
                    )}
                    {PRICE_FACTOR < 1 && MONTHLY_FACTOR < 1 && ", "}
                    {MONTHLY_FACTOR < 1 && (
                      <span className="text-neutral-300 font-medium">
                        havidíjak −{Math.round((1 - MONTHLY_FACTOR) * 100)}%
                      </span>
                    )}
                    {". "}
                  </>
                )}
                Szorzók: ügyfél ×{clientType.mult} · iparág ×{industry.mult}. Az árak ÁFA-mentesek.
              </p>

              {calc.needsTalk && (
                <div className="mb-4 rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-neutral-300">
                  Néhány tételnél a pontos ár az igényektől függ — ezt egy rövid beszélgetésen véglegesítjük közösen.
                </div>
              )}

              <label className="flex items-start gap-2 mb-5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requestCustom}
                  onChange={(e) => setRequestCustom(e.target.checked)}
                  className="mt-0.5 size-4 accent-blue-600"
                />
                <span className="text-sm text-neutral-300">
                  Egyedi elképzelésem van — kérek <strong>személyre szabott ajánlatot</strong>.
                </span>
              </label>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-5 text-center"
                >
                  <CheckCircle2 className="size-10 text-neutral-300 mx-auto mb-2" />
                  <p className="font-bold text-white mb-1">Megkaptuk, köszönjük!</p>
                  <p className="text-sm text-neutral-300">24 órán belül visszajelzünk a személyre szabott ajánlattal.</p>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-3">
                  <input {...GOTCHA_PROPS} value={gotcha} onChange={(e) => setGotcha(e.target.value)} />
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    placeholder="Neved *"
                    className="w-full rounded-lg border border-white/10 bg-panel-strong px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
                  />
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    required
                    placeholder="Email cím *"
                    className="w-full rounded-lg border border-white/10 bg-panel-strong px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
                  />
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Telefonszám (opcionális)"
                    className="w-full rounded-lg border border-white/10 bg-panel-strong px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
                  />
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={3}
                    placeholder="Megjegyzés, részletek... (opcionális)"
                    className="w-full rounded-lg border border-white/10 bg-panel-strong px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
                  />
                  <button
                    disabled={loading}
                    className="group relative w-full overflow-hidden rounded-lg bg-brand-gradient px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <Send className="size-4" />
                      {loading ? "Küldés..." : requestCustom || calc.hasCustom ? "Egyedi ajánlatkérés elküldése" : "Ajánlatkérés elküldése"}
                    </span>
                  </button>
                  {error && <p className="text-center text-sm text-red-400">{error}</p>}
                  <p className="text-[11px] text-center text-neutral-500">
                    A választásod összegzését elküldöd nekünk, és személyesen visszajelzünk.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Végső összegző — amit kiválasztottál */}
        <div className="mt-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-white mb-1">Összegzés — amit kiválasztottál</h2>
          <p className="text-sm text-neutral-400 mb-4">Az alábbi tételeket küldöd át ajánlatkérésként.</p>
          {calc.lines.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-panel p-6 text-sm text-neutral-500">
              Még nem választottál ki tételt — jelölj be fent, amire szükséged van.
            </div>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-panel overflow-hidden">
              <div className="divide-y divide-white/5">
                {calc.lines.map((l, i) => (
                  <div key={i} className="flex items-center justify-between gap-4 px-5 py-3">
                    <span className="text-sm text-neutral-200">{l.name}</span>
                    <span className="text-sm text-neutral-400 tabular-nums whitespace-nowrap">{l.price}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 bg-white/[0.02] divide-y divide-white/5">
                <div className="flex items-center justify-between px-5 py-3">
                  <span className="text-sm font-medium text-white">Egyszeri összesen</span>
                  <span className="flex items-baseline gap-2">
                    {calc.onceList > calc.onceTotal && (
                      <span className="text-xs text-neutral-500 line-through tabular-nums">{formatFt(calc.onceList)}</span>
                    )}
                    <span className="font-display font-bold text-white tabular-nums">{formatFt(calc.onceTotal)}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between px-5 py-3">
                  <span className="text-sm font-medium text-white">Havidíj összesen</span>
                  <span className="flex items-baseline gap-2">
                    {calc.monthlyList > calc.monthlyTotal && (
                      <span className="text-xs text-neutral-500 line-through tabular-nums">{formatFt(calc.monthlyList)}</span>
                    )}
                    <span className="font-display font-bold text-white tabular-nums">{formatFt(calc.monthlyTotal)} / hó</span>
                  </span>
                </div>
                {calc.adBudget > 0 && (
                  <div className="flex items-center justify-between px-5 py-3">
                    <span className="text-sm text-neutral-400">+ hirdetési büdzsé (közvetlenül a platformnak)</span>
                    <span className="text-sm text-neutral-300 tabular-nums">{formatFt(calc.adBudget)} / hó</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---- segéd-komponensek ---- */

function ItemCard({
  it,
  accent,
  on,
  onToggle,
  qtyVal,
  onQty,
}: {
  it: PriceItem;
  accent: PriceGroup["accent"];
  on: boolean;
  onToggle: () => void;
  qtyVal: number;
  onQty: (v: number) => void;
}) {
  const vdisc = it.perUnit && it.maxDiscount ? perUnitVolumeDiscount(qtyVal, it.maxDiscount) : 0;
  const unitOnce = (it.once || 0) * (1 - vdisc);
  const showVol = on && it.perUnit && it.maxDiscount && vdisc > 0;
  return (
    <div
      className={`rounded-xl border p-4 transition ${
        on ? ACCENT_SEL[accent] : "border-white/10 bg-panel hover:border-white/10"
      }`}
    >
      <button type="button" onClick={onToggle} className="w-full text-left flex items-start gap-3">
        <span
          className={`mt-0.5 flex size-5 flex-shrink-0 items-center justify-center rounded-md border ${
            on ? `border-transparent ${ACCENT_DOT[accent]}` : "border-white/20"
          }`}
        >
          {on && <Check className="size-3.5 text-black" />}
        </span>
        <span className="flex-1">
          <span className="block text-sm font-medium text-white">{it.name}</span>
          {it.hint && <span className="block text-xs text-neutral-500 mt-0.5">{it.hint}</span>}
          <span className="block text-xs mt-1">
            {showVol ? (
              <>
                <span className="text-neutral-500 line-through">{discFt(it.once || 0)}</span>{" "}
                <span className="text-neutral-300 font-medium">{discFt(unitOnce)}</span>
                <span className="text-neutral-500">
                  {" "}
                  / {it.perUnit} (−{Math.round(vdisc * 100)}%{vdisc >= (it.maxDiscount || 0) ? ", max" : ""})
                </span>
              </>
            ) : (
              <span className="text-neutral-400">{priceLabel(it)}</span>
            )}
          </span>
        </span>
      </button>
      {on && it.perUnit && (
        <div className="mt-3 flex items-center justify-between pl-8">
          <span className="text-xs text-neutral-400">{it.perUnit === "fő" ? "Résztvevők" : "Mennyiség"} ({it.perUnit})</span>
          <Stepper value={qtyVal} min={1} onChange={onQty} />
        </div>
      )}
    </div>
  );
}

function GroupSection({
  g,
  number,
  selected,
  onToggle,
  qty,
  setQty,
}: {
  g?: PriceGroup;
  number: number;
  selected: Set<string>;
  onToggle: (id: string) => void;
  qty: Record<string, number>;
  setQty: React.Dispatch<React.SetStateAction<Record<string, number>>>;
}) {
  // A managerben törölhető egy egész kategória — ilyenkor a blokk kimarad.
  if (!g || g.items.length === 0) return null;
  return (
    <Block title={`${number}. ${g.title}`} subtitle={g.hint}>
      <div className="grid sm:grid-cols-2 gap-3">
        {g.items.map((it) => (
          <ItemCard
            key={it.id}
            it={it}
            accent={g.accent}
            on={selected.has(it.id)}
            onToggle={() => onToggle(it.id)}
            qtyVal={qty[it.id] || 1}
            onQty={(v) => setQty((h) => ({ ...h, [it.id]: v }))}
          />
        ))}
      </div>
    </Block>
  );
}

function Block({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }}>
      <h2 className="font-display text-xl md:text-2xl font-bold text-white mb-1">{title}</h2>
      {subtitle ? <p className="text-sm text-neutral-400 mb-4">{subtitle}</p> : <div className="mb-4" />}
      {children}
    </motion.div>
  );
}

function Stepper({ value, onChange, min = 0 }: { value: number; onChange: (v: number) => void; min?: number }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="inline-flex size-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:bg-white/10"
        aria-label="Csökkentés"
      >
        <Minus className="size-4" />
      </button>
      <span className="w-8 text-center text-sm font-medium text-white tabular-nums">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="inline-flex size-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white hover:bg-white/10"
        aria-label="Növelés"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
}) {
  return (
    <label className="block">
      <span className="block text-xs text-neutral-400 mb-1.5">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-white/10 bg-panel-strong px-3 py-2.5 text-sm text-white focus:border-blue-500/60 focus:outline-none focus:ring-1 focus:ring-blue-500/30 transition"
      >
        {options.map((o) => (
          <option key={o.id} value={o.id} className="bg-[#141416]">
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Row({ label, value, original, big = false }: { label: string; value: string; original?: string; big?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-neutral-400">{label}</span>
      <span className="flex items-baseline gap-2">
        {original && <span className="text-xs text-neutral-500 line-through tabular-nums">{original}</span>}
        <span className={big ? "font-display text-xl font-bold text-white tabular-nums" : "text-sm text-neutral-300 tabular-nums"}>
          {value}
        </span>
      </span>
    </div>
  );
}
