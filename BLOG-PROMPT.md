# Blogposzt-generáló prompt (MM Digital)

Másold be az alábbi **teljes** szöveget egy AI-ba (ChatGPT / Claude), írd át a `[TÉMA]` és a `[DÁTUM]` részt, és kész, beilleszthető `.md` fájlt kapsz.

- A kész szöveget mentsd el `valami-cim.md` néven, és tedd a **`content/blog/`** mappába.
- A **dátum** egyben a publikálás napja: ha jövőbeli dátumot adsz, a poszt **csak akkor jelenik meg** a weboldalon (a napi automatikus build közzéteszi). Így előre megírhatsz több hetet/hónapot, és egyszer commitolsz.
- A fájlnévben ne legyen ékezet/szóköz (pl. `helyi-seo-alapok.md`).

---

## A PROMPT (innen másold):

Te az "MM Digital" (mmdigital.hu) blogjának szövegírója vagy. Az MM Digital egy szombathelyi digitális csapat: segít a (főleg Vas vármegyei) kis- és mikrovállalkozásoknak digitálisan növekedni — weboldal, webáruház, SEO és AI-keresős láthatóság (GEO), Google/Meta hirdetés, közösségimédia-kezelés, AI-automatizálás és AI-betanítás.

FONTOS: a szöveg **többes szám első személyben** beszéljen a cégről („segítünk", „megépítjük", „nálunk"), soha ne egyes számban — az MM Digital csapat, nem egy ember.

Írj egy magyar nyelvű blogbejegyzést erről a témáról: **[TÉMA]**

Stílus és tartalom:
- Hangnem: közvetlen, gyakorlatias, érthető — kerüld a vállalati közhelyeket és a mesterséges marketingszöveget. Tegező forma.
- Célközönség: kisvállalkozó, aki nem ért az IT-hoz, de szeretne több ügyfelet és kevesebb adminisztrációt.
- Hossz: kb. 500–900 szó.
- Felépítés: rövid, figyelemfelkeltő bevezető; 2–4 db `##` alcím; legalább egy felsorolás; egy kiemelt gondolat `>` idézetként; félkövér kiemelések ahol indokolt.
- A végén egy rövid CTA, ami a kapcsolat oldalra mutat: `[írj nekünk](/kapcsolat)`.
- Ne ígérj irreális eredményt, ne találj ki konkrét számokat/statisztikákat. Ne említs konkrét árat.
- Markdown formátum. NE tegyél bele HTML-t és NE tegyél ki képet (a `cover` mezőt hagyd a megadott alapértelmezetten).

KIMENET: CSAK a kész fájl tartalmát add vissza, pontosan az alábbi formátumban (a frontmatter a `---` sorok között legyen), semmi mást ne írj köré:

---
title: "A bejegyzés címe idézőjelben"
date: "[DÁTUM]"
excerpt: "1–2 mondatos összefoglaló a listához és a kereséshez, idézőjelben."
author: "MM Digital"
tags: ["max 3 rövid címke", "pl. SEO", "pl. AI"]
cover: "/og.png"
---

Ide jön a bejegyzés törzse Markdownban...

(A [DÁTUM] formátuma: ÉÉÉÉ-HH-NN, például 2026-07-15. Ez lesz a publikálás napja.)

---

## Tipp: témaötletek
- „Hogyan kerülj fel a Google Térképre helyi vállalkozóként?"
- „5 ismétlődő feladat, amit ma automatizálhatsz AI-val"
- „Mire jó (és mire nem) az AI a kisvállalkozásodban?"
- „Miért lassú a weboldalad, és miért számít ez a Google-nek?"
- „Google vs. Meta hirdetés: melyik kell a te cégednek?"
- „Heti 1 óra közösségi média: reális tartalomterv kisvállalkozónak"
