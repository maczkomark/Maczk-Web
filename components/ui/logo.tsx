import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A jelkép az EREDETI, változatlan logófájl (public/logo-mark.png) — fekete
 * négyzet, fehér M monogram. Ehhez ne nyúljunk: ez a márka bevált jele.
 * Csak a mellette futó névrész változott Maczkó Web-ről MM Digital-ra.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/logo-mark.png"
      alt=""
      width={397}
      height={395}
      priority
      className={cn("shrink-0 rounded-md", className)}
    />
  );
}

export function Logo({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
  /** @deprecated a jelkép már raszteres logófájl, nincs szükség egyedi SVG id-prefixre */
  idPrefix?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <LogoMark className={cn("size-9", markClassName)} />
      <span className="font-display text-base font-semibold uppercase tracking-[0.18em] text-white">
        MM Digital
      </span>
    </span>
  );
}
