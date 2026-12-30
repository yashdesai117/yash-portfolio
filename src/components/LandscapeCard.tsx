"use client";

import Image from "next/image";
import type { CatalogItem } from "@/types/catalog";

interface LandscapeCardProps {
  item: CatalogItem;
  isFirst?: boolean;
  isLast?: boolean;
  onOpen: (item: CatalogItem) => void;
}

const GRADIENT_BY_SLUG: Record<string, string> = {
  "shopdeck-growth-manager": "from-[#065f46] via-[#022c22] to-[#0a0a0c]",
  "draftpunks-growth-associate": "from-[#9a3412] via-[#3b1305] to-[#0a0a0c]",
  "amul-sales-marketing-intern": "from-[#881337] via-[#310715] to-[#0a0a0c]",
  "prepbee-brand-intern": "from-[#312e81] via-[#131136] to-[#0a0a0c]",
  "banesto-wealth-intern": "from-[#78350f] via-[#2c1306] to-[#0a0a0c]",
  "ey-techathon-kubero": "from-[#715e0a] via-[#2b2407] to-[#0a0a0c]",
  "tcpl-tata-sampann": "from-[#14532d] via-[#072614] to-[#0a0a0c]",
  "bajaj-atom-fantastic-four": "from-[#1e3a8a] via-[#0c1a42] to-[#0a0a0c]",
  "samsung-edge-arena": "from-[#0c4a6e] via-[#072235] to-[#0a0a0c]",
  "schneider-volt-msme": "from-[#065f46] via-[#042a1f] to-[#0a0a0c]",
  "iift-mba": "from-[#831843] via-[#360820] to-[#0a0a0c]",
  "gujarat-university-bba": "from-[#6b1538] via-[#2b0717] to-[#0a0a0c]",
};

function getGradientClass(item: CatalogItem): string {
  if (GRADIENT_BY_SLUG[item.slug]) return GRADIENT_BY_SLUG[item.slug];
  if (item.kind === "credential") {
    return "from-[#3d1218] via-[#1b1416] to-[#0c0c0e]";
  }
  return "from-[#27272a] via-[#161618] to-[#0a0a0c]";
}

/**
 * 16:10 contextual thumbnail card with a multi-stop black shaded gradient scrim
 * above the artwork so white text stays crisp and aligned across every row.
 */
export function LandscapeCard({
  item,
  isFirst = false,
  isLast = false,
  onOpen,
}: LandscapeCardProps) {
  const originClass = isFirst
    ? "md:origin-left"
    : isLast
      ? "md:origin-right"
      : "md:origin-center";

  const gradientClass = getGradientClass(item);

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className={`group/land relative flex h-[192px] w-[296px] shrink-0 snap-start cursor-pointer flex-col overflow-hidden rounded-[6px] bg-gradient-to-br p-5 text-left ring-1 ring-white/10 transition-all duration-200 ease-out hover:z-20 hover:shadow-[0_18px_40px_rgba(0,0,0,0.85)] hover:ring-white/30 md:hover:scale-[1.04] sm:h-[200px] sm:w-[324px] ${gradientClass} ${originClass}`}
    >
      {/* Contextual thumbnail image */}
      {item.posterImage && (
        <>
          <Image
            src={item.posterImage}
            alt=""
            fill
            sizes="(max-width: 640px) 296px, 324px"
            className="object-cover object-center transition-transform duration-500 ease-out group-hover/land:scale-105"
          />
          {/* Black shaded gradient scrim above thumbnail so white text is 100% legible */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.52) 32%, rgba(0,0,0,0.82) 70%, rgba(0,0,0,0.95) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent"
          />
        </>
      )}

      {/* Deterministic top-down white text baselines */}
      <span className="relative z-10 text-[11px] font-semibold tracking-[0.14em] text-white/85 uppercase drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
        {item.period}
      </span>

      <h3 className="relative z-10 mt-4 line-clamp-2 min-h-[44px] text-[18px] font-bold leading-[1.22] text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] sm:text-[19px]">
        {item.title}
      </h3>

      {item.organization && (
        <p className="relative z-10 mt-1 truncate text-[13px] font-medium text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
          {item.organization}
        </p>
      )}

      <p className="relative z-10 mt-2 line-clamp-2 text-[13px] leading-[1.4] text-white/75 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
        {item.shortSummary}
      </p>
    </button>
  );
}
