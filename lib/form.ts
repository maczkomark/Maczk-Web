/**
 * Az ajánlatkérő űrlap beküldési végpontja és tokenje.
 *
 * FONTOS, hogy ne legyen félreértés: ez az érték NEM titok, és nem is lehet az.
 * Az oldal statikus export (next.config.mjs: output: "export"), tehát nincs
 * szerveroldali futásidő, ami elrejthetné — a böngészőnek magának kell
 * elküldenie a tokent a POST-tal, így az bekerül a kliens kódjába és a lap
 * forrásában bárki elolvashatja. Bármilyen kódolás/darabolás csak látszat.
 *
 * A valódi védelmet a token aláírt tartalma adja, amit a VPS ellenőriz:
 *   - a címzett (info@mmdigital.hu) bele van írva, tehát nem téríthető el,
 *   - és csak a felsorolt originekről (mmdigital.hu, www.mmdigital.hu)
 *     fogadja el a beküldést.
 * Ezért egy kiszivárgott token legrosszabb esetben is csak az mmdigital.hu-ról
 * küldött levélszemétre jó — máshová nem irányítható, más domainről nem megy át.
 *
 * A környezeti változó továbbra is felülírja: ha a tokent cserélni kell, elég
 * a NEXT_PUBLIC_FORM_TOKEN-t beállítani, kódmódosítás nélkül.
 */
const DEFAULT_ENDPOINT = "https://api.maczkoweb.hu/api/contact";

/** 2026-08-23-án generált token — címzett: info@mmdigital.hu */
const DEFAULT_TOKEN =
  "eyJzaXRlIjoiTU0gRGlnaXRhbCIsInRvIjoiaW5mb0BtbWRpZ2l0YWwuaHUiLCJvcmlnaW5zIjpbImh0dHBzOi8vbW1kaWdpdGFsLmh1IiwiaHR0cHM6Ly93d3cubW1kaWdpdGFsLmh1Il0sImZyb21OYW1lIjoiTU0gRGlnaXRhbCB3ZWJvbGRhbCIsInN1YmplY3RQcmVmaXgiOiLDmmogbWVna2VyZXPDqXMg4oCUIE1NIERpZ2l0YWwifQ.YB4rAz5ziGqWb2aev4hzI5UeDD-TXMJ4EIe6oiEH84o";

export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || DEFAULT_ENDPOINT;
export const FORM_TOKEN = process.env.NEXT_PUBLIC_FORM_TOKEN || DEFAULT_TOKEN;
