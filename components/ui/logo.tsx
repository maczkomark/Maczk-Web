import { cn } from "@/lib/utils";

/**
 * MM Digital jelkép — inline SVG, hogy a gradiens pontosan kövesse az arculatot
 * és ne kelljen külön raszteres logófájlt karbantartani (retina/dark-mode gond nélkül).
 * A `id` prefix azért kell, mert egy oldalon több példány is előfordul (navbar + footer),
 * és az azonos gradiens-ID-k ütköznének.
 */
export function LogoMark({ className, idPrefix = "mm" }: { className?: string; idPrefix?: string }) {
  const gradId = `${idPrefix}-logo-grad`;
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1D4ED8" />
          <stop offset="0.5" stopColor="#2563EB" />
          <stop offset="1" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="12" fill={`url(#${gradId})`} />
      {/* Két összekapcsolt "M" — a márkanév monogramja, egyetlen folytonos vonallal. */}
      <path
        d="M10 34V16l7 9 7-9v18"
        fill="none"
        stroke="#fff"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 34V16l7 9 7-9v18"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.62"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  idPrefix,
}: {
  className?: string;
  markClassName?: string;
  idPrefix?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className={cn("size-9 rounded-xl", markClassName)} idPrefix={idPrefix} />
      <span className="font-display text-lg font-bold tracking-tight text-white">
        MM<span className="text-sky-400"> Digital</span>
      </span>
    </span>
  );
}
