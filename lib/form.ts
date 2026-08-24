/**
 * Az ajánlatkérő űrlapok beküldési végpontja.
 *
 * A korábbi rendszer (api.maczkoweb.hu + aláírt `_token` rejtett mező) le lett
 * váltva: az új Űrlapkezelő a végpont URL-jében hordozza az azonosítót, és a
 * beküldés jogosultságát az engedélyezett domainek listája alapján dönti el
 * (CORS + origin-ellenőrzés szerveroldalon). Ezért `_token` már NEM kell.
 *
 * Spamszűrés két rejtett mezővel történik, mindkettőt küldjük:
 *   _gotcha — csapdamező. Ember nem látja, robot kitölti; ha ki van töltve, dobja.
 *   _ts     — az űrlap megnyitásának ideje (epoch ms). Ebből látszik, ha egy
 *             beküldés emberi tempóhoz képest gyanúsan gyorsan érkezett.
 *
 * A környezeti változó felülírja, így végpontot cserélni kódmódosítás nélkül is
 * lehet (Cloudflare → Variables and secrets).
 */
export const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://form.mmdigital.hu/api/form/XStsRwNGKt1P";

/** A rejtett csapdamező neve — egy helyen, hogy az űrlapok ne csússzanak szét. */
export const GOTCHA_FIELD = "_gotcha";

/**
 * A csapdamező stílusa. Nem `display:none` és nem `hidden`: azt sok bot
 * felismeri és kihagyja. Képernyőn kívülre toljuk, és a képernyőolvasók elől
 * is elrejtjük, hogy valódi felhasználót se zavarjon.
 */
export const GOTCHA_PROPS = {
  type: "text" as const,
  name: GOTCHA_FIELD,
  tabIndex: -1,
  autoComplete: "off",
  className: "absolute -left-[9999px] opacity-0 pointer-events-none",
  "aria-hidden": true,
};
