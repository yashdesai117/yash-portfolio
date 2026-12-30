"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselRowProps {
  id?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

/**
 * Horizontal Netflix shelf aligned strictly to the page's 4vw vertical grid axis.
 * Uses scroll-pl-[4vw] so overflowing rows never snap past the left margin, and
 * shows left/right arrows only when scrollable in that direction.
 */
export function CarouselRow({ id, title, children }: CarouselRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollArrows = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollArrows();
    window.addEventListener("resize", updateScrollArrows, { passive: true });
    return () => window.removeEventListener("resize", updateScrollArrows);
  }, [updateScrollArrows]);

  const scroll = (direction: "left" | "right") => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      id={id}
      className="group/row relative w-full scroll-mt-20 py-5 sm:py-7"
    >
      <div className="mb-2.5 px-5 sm:mb-3 sm:px-[4vw]">
        <h2 className="text-[19px] font-semibold tracking-[-0.015em] text-[#e5e5e5] sm:text-[23px]">
          {title}
        </h2>
      </div>

      <div className="relative">
        {canScrollLeft && (
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label={`Scroll ${title} left`}
            className="absolute inset-y-4 left-0 z-30 hidden w-[4vw] min-w-[44px] items-center justify-center bg-gradient-to-r from-[#141414]/95 via-[#141414]/70 to-transparent text-white opacity-0 transition-opacity duration-150 hover:from-[#141414] group-hover/row:opacity-100 md:flex"
          >
            <ChevronLeft className="h-8 w-8" />
          </button>
        )}

        <div
          ref={scrollerRef}
          onScroll={updateScrollArrows}
          className="no-scrollbar flex snap-x snap-proximity scroll-pl-5 gap-3 overflow-x-auto px-5 py-4 sm:scroll-pl-[4vw] sm:gap-3.5 sm:px-[4vw]"
        >
          {children}
        </div>

        {canScrollRight && (
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label={`Scroll ${title} right`}
            className="absolute inset-y-4 right-0 z-30 hidden w-[4vw] min-w-[44px] items-center justify-center bg-gradient-to-l from-[#141414]/95 via-[#141414]/70 to-transparent text-white opacity-0 transition-opacity duration-150 hover:from-[#141414] group-hover/row:opacity-100 md:flex"
          >
            <ChevronRight className="h-8 w-8" />
          </button>
        )}
      </div>
    </section>
  );
}
