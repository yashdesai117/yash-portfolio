"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus, Search, X } from "lucide-react";
import { OWNER } from "@/data/profile";
import {
  buildShortlistSummary,
  CATEGORY_FILTERS,
  filterCatalogItems,
} from "@/lib/search";
import { ProjectPosterArt } from "@/components/ProjectPosterArt";
import type { CatalogItem, CategoryFilter } from "@/types/catalog";

interface SearchOverlayProps {
  open: boolean;
  items: CatalogItem[];
  shortlist: string[];
  initialQuery?: string;
  onClose: () => void;
  onSelectItem: (item: CatalogItem) => void;
  onToggleSave: (slug: string) => void;
}

export function SearchOverlay(props: SearchOverlayProps) {
  return (
    <AnimatePresence>
      {props.open && (
        <SearchDialog
          key={`search-${props.initialQuery ?? ""}`}
          {...props}
        />
      )}
    </AnimatePresence>
  );
}

function SearchDialog({
  items,
  shortlist,
  initialQuery = "",
  onClose,
  onSelectItem,
  onToggleSave,
}: SearchOverlayProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [copiedSummary, setCopiedSummary] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.setTimeout(() => inputRef.current?.focus(), 40);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const filtered = useMemo(
    () => filterCatalogItems(items, query, category),
    [items, query, category]
  );

  const savedItems = useMemo(
    () => items.filter((item) => shortlist.includes(item.slug)),
    [items, shortlist]
  );

  const handleCopySummary = async () => {
    const text = buildShortlistSummary(savedItems, window.location.origin);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <motion.div
      key="search-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 p-3 pt-10 sm:p-6 sm:pt-14"
    >
      <motion.div
        key="search-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Search portfolio"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[86vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[6px] bg-[#181818] shadow-[0_24px_64px_rgba(0,0,0,0.9)]"
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5 sm:px-6">
          <Search className="h-5 w-5 shrink-0 text-[#808080]" />
          <label htmlFor="portfolio-search" className="sr-only">
            Search projects, skills, brands, or tools
          </label>
          <input
            ref={inputRef}
            id="portfolio-search"
            name="portfolio-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, roles, skills, or brands"
            className="w-full bg-transparent text-[16px] font-medium text-white placeholder-[#808080] outline-none focus-visible:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="text-[#808080] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-[12px] font-medium text-[#b3b3b3] hover:text-white"
          >
            Close
          </button>
        </div>

        {/* Clean horizontal underline filter tabs */}
        <div className="no-scrollbar flex shrink-0 items-center gap-5 overflow-x-auto border-b border-white/10 px-4 sm:px-6">
          {CATEGORY_FILTERS.map((tab) => {
            const active = category === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`shrink-0 border-b-2 py-3 text-[13px] leading-normal font-semibold transition-colors ${
                  active
                    ? "border-[#E50914] text-white"
                    : "border-transparent text-[#9e9e9e] hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[15px] text-[#b3b3b3]">
                No matches for &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-3 text-[14px] font-semibold text-white underline underline-offset-4"
              >
                Show all items
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((item) => {
                const isSaved = shortlist.includes(item.slug);
                return (
                  <div
                    key={item.slug}
                    className="group flex flex-col overflow-hidden rounded-[4px] bg-[#141414]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectItem(item);
                      }}
                      className="relative aspect-[2/3] w-full overflow-hidden text-left"
                    >
                      {item.kind === "project" || item.kind === "casecomp" ? (
                        <ProjectPosterArt
                          slug={item.slug}
                          posterImage={item.posterImage}
                          accentHex={item.accentHex}
                          alt={item.title}
                          year={item.period.slice(-2)}
                        />
                      ) : (
                        <div className="relative h-full w-full bg-[#1e1e22]">
                          <div
                            className="h-[4px] w-full"
                            style={{ backgroundColor: item.accentHex }}
                          />
                          <div className="px-3.5 pt-3">
                            <span
                              className="font-display-condensed text-[72px] leading-none opacity-80"
                              style={{ color: item.accentHex }}
                            >
                              {(item.organization ?? item.title).slice(0, 2).toUpperCase()}
                            </span>
                          </div>
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 p-3">
                        <p className="line-clamp-2 text-[14px] font-bold leading-tight text-white">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[12px] text-[#b3b3b3]">
                          {item.organization ?? item.period}
                        </p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleSave(item.slug)}
                      className="flex h-9 items-center justify-center gap-1.5 border-t border-white/10 text-[12px] font-medium text-[#d2d2d2] hover:bg-[#222224] hover:text-white"
                    >
                      {isSaved ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Saved
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" />
                          My List
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 bg-[#141414] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-[13px] font-medium text-[#d2d2d2]">
            My List: {savedItems.length} saved
          </p>

          <div className="flex items-center gap-2.5">
            {savedItems.length > 0 && (
              <button
                type="button"
                onClick={handleCopySummary}
                className="nf-press h-9 rounded-[4px] bg-[#2a2a2c] px-3.5 text-[13px] font-semibold text-white hover:bg-[#3a3a3d]"
              >
                {copiedSummary ? "Copied" : "Copy list"}
              </button>
            )}
            <a
              href={OWNER.cvPdfPath}
              download="Yash-Desai-CV.pdf"
              onClick={onClose}
              className="nf-press inline-flex h-9 items-center rounded-[4px] bg-[#E50914] px-4 text-[13px] font-semibold text-white hover:bg-[#c11119]"
            >
              Download CV
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
