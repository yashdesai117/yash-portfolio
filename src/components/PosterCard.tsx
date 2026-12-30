"use client";

import { Check, ChevronDown, Play, Plus } from "lucide-react";
import { ProjectPosterArt } from "@/components/ProjectPosterArt";
import type { CatalogItem } from "@/types/catalog";

interface PosterCardProps {
  item: CatalogItem;
  isFirst?: boolean;
  isLast?: boolean;
  saved: boolean;
  onOpen: (item: CatalogItem) => void;
  onToggleSave: (slug: string) => void;
}

/**
 * Borderless Netflix 2:3 vertical tile: sharp 4px radius, zero resting borders,
 * clean hover scale with origin-left/right safety and solid action buttons.
 */
export function PosterCard({
  item,
  isFirst = false,
  isLast = false,
  saved,
  onOpen,
  onToggleSave,
}: PosterCardProps) {
  const originClass = isFirst
    ? "md:origin-left"
    : isLast
      ? "md:origin-right"
      : "md:origin-center";

  return (
    <article
      className={`group/card relative h-[268px] w-[178px] shrink-0 snap-start overflow-hidden rounded-[4px] bg-[#181818] transition-transform duration-200 ease-out hover:z-20 hover:shadow-[0_14px_32px_rgba(0,0,0,0.85)] md:hover:scale-[1.07] ${originClass} sm:h-[296px] sm:w-[198px]`}
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`Open ${item.title}`}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer text-left focus-visible:outline-none"
      >
        <ProjectPosterArt
          slug={item.slug}
          posterImage={item.posterImage}
          accentHex={item.accentHex}
          alt={item.title}
          year={item.period.slice(-2)}
        />
      </button>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 p-3.5">
        <h3 className="line-clamp-2 text-[15px] font-bold leading-[1.2] text-white">
          {item.title}
        </h3>

        <p className="mt-1 line-clamp-2 text-[12px] leading-[1.35] text-[#b3b3b3] md:group-hover/card:hidden">
          {item.organization ?? item.period}
        </p>

        {/* Netflix hover action toolbar */}
        <div className="pointer-events-auto mt-2.5 hidden flex-col gap-2 md:group-hover/card:flex">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpen(item);
                }}
                aria-label={`View ${item.title}`}
                className="nf-press flex h-7 w-7 items-center justify-center rounded-full bg-white text-black hover:bg-white/80"
              >
                <Play className="h-3.5 w-3.5 fill-black" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(item.slug);
                }}
                aria-label={saved ? `Remove ${item.title}` : `Save ${item.title}`}
                className="nf-press flex h-7 w-7 items-center justify-center rounded-full border border-white/60 bg-[#181818]/80 text-white hover:border-white"
              >
                {saved ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              </button>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpen(item);
              }}
              aria-label={`Details for ${item.title}`}
              className="nf-press flex h-7 w-7 items-center justify-center rounded-full border border-white/60 bg-[#181818]/80 text-white hover:border-white"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="text-[12px] font-medium leading-[1.25] text-white">
            {item.hoverImpact}
          </p>
        </div>
      </div>
    </article>
  );
}
