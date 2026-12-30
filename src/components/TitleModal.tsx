"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Plus,
  X,
} from "lucide-react";
import { getNextItem } from "@/data/catalog";
import { ProjectPosterArt } from "@/components/ProjectPosterArt";
import { TrailerPlayer } from "@/components/TrailerPlayer";
import type { CatalogItem } from "@/types/catalog";

interface TitleModalProps {
  item: CatalogItem | null;
  saved: boolean;
  onClose: () => void;
  onSelectItem: (item: CatalogItem) => void;
  onToggleSave: (slug: string) => void;
}

/**
 * Authentic Netflix title-detail modal: flat #181818 surface, 6px radius,
 * synopsis left + muted-key metadata right, divider-separated KPI strip, clean episodes list.
 */
export function TitleModal({
  item,
  saved,
  onClose,
  onSelectItem,
  onToggleSave,
}: TitleModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  const handleCopyShareLink = async () => {
    if (!item) return;
    const url = `${window.location.origin}/title/${item.slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const nextItem = item ? getNextItem(item.slug) : null;

  const orgLine = item
    ? item.location &&
      item.organization &&
      item.organization.includes(item.location)
      ? item.organization
      : item.location &&
          item.organization &&
          item.location.startsWith(item.organization)
        ? item.location
        : item.location &&
            item.organization &&
            item.location !== item.organization
          ? `${item.organization} · ${item.location}`
          : item.organization ?? item.period
    : "";

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-3 pt-8 sm:p-6 sm:pt-12"
        >
          <motion.div
            key={item.slug}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative mb-10 w-full max-w-[840px] overflow-hidden rounded-[6px] bg-[#181818] shadow-[0_24px_64px_rgba(0,0,0,0.9)]"
          >
            {/* Top visual banner (or unobstructed 16:9 trailer player when available) */}
            {item.trailerVideoPath ? (
              <div className="relative bg-black">
                <TrailerPlayer
                  src={item.trailerVideoPath}
                  poster={item.posterImage}
                  title={item.title}
                />

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="nf-press absolute right-4 top-4 z-30 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-white ring-1 ring-white/25 hover:bg-black"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="border-b border-white/10 bg-[#181818] px-5 pt-5 pb-5 sm:px-9 sm:pt-6">
                  <h2
                    id="modal-title"
                    className="text-[26px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[34px]"
                  >
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[14px] text-[#b3b3b3]">{orgLine}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {item.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-bold text-black hover:bg-white/80"
                      >
                        {link.kind === "releases" ? (
                          <Download className="h-4 w-4" />
                        ) : (
                          <ExternalLink className="h-4 w-4" />
                        )}
                        {link.label}
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={() => onToggleSave(item.slug)}
                      aria-label={saved ? "Remove from list" : "Add to list"}
                      className="nf-press flex h-10 items-center gap-2 rounded-[4px] bg-[rgba(109,109,110,0.6)] px-4 text-[14px] font-semibold text-white hover:bg-[rgba(109,109,110,0.4)]"
                    >
                      {saved ? (
                        <>
                          <Check className="h-4 w-4" />
                          Saved
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          My List
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyShareLink}
                      className="nf-press inline-flex h-10 items-center gap-1.5 rounded-[4px] px-3 text-[13px] font-medium text-[#d2d2d2] hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy link
                        </>
                      )}
                    </button>

                    <Link
                      href={`/title/${item.slug}`}
                      className="text-[13px] font-medium text-[#b3b3b3] hover:text-white"
                    >
                      Open page
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative h-[220px] w-full overflow-hidden bg-[#111] sm:h-[290px]">
                {item.kind === "project" ? (
                  <ProjectPosterArt
                    slug={item.slug}
                    posterImage={item.posterImage}
                    accentHex={item.accentHex}
                    alt={item.title}
                    year={item.period.slice(-2)}
                  />
                ) : (
                  <div className="h-full w-full bg-[#202022]" />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/45 to-black/25" />

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="nf-press absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#181818] text-white hover:bg-[#2a2a2a]"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="absolute inset-x-5 bottom-5 sm:inset-x-9 sm:bottom-6">
                  <h2
                    id="modal-title"
                    className="text-[28px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-[38px]"
                  >
                    {item.title}
                  </h2>
                  <p className="mt-1 text-[14px] text-[#b3b3b3]">{orgLine}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    {item.deckPdfPath && (
                      <a
                        href={item.deckPdfPath}
                        download
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-bold text-black hover:bg-white/80"
                      >
                        <Download className="h-4 w-4" />
                        Download deck
                      </a>
                    )}
                    {item.deckPdfPath && (
                      <a
                        href={item.deckPdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-[rgba(109,109,110,0.6)] px-4 text-[14px] font-semibold text-white hover:bg-[rgba(109,109,110,0.4)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Open PDF
                      </a>
                    )}
                    {item.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-bold text-black hover:bg-white/80"
                      >
                        {link.kind === "releases" ? (
                          <Download className="h-4 w-4" />
                        ) : (
                          <ExternalLink className="h-4 w-4" />
                        )}
                        {link.label}
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={() => onToggleSave(item.slug)}
                      aria-label={saved ? "Remove from list" : "Add to list"}
                      className="nf-press flex h-10 items-center gap-2 rounded-[4px] bg-[rgba(109,109,110,0.6)] px-4 text-[14px] font-semibold text-white hover:bg-[rgba(109,109,110,0.4)]"
                    >
                      {saved ? (
                        <>
                          <Check className="h-4 w-4" />
                          Saved
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          My List
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyShareLink}
                      className="nf-press inline-flex h-10 items-center gap-1.5 rounded-[4px] px-3 text-[13px] font-medium text-[#d2d2d2] hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy link
                        </>
                      )}
                    </button>

                    <Link
                      href={`/title/${item.slug}`}
                      className="text-[13px] font-medium text-[#b3b3b3] hover:text-white"
                    >
                      Open page
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Body */}
            <div className="space-y-7 px-5 py-6 sm:px-9 sm:py-7">
              {/* Two-column real Netflix metadata layout */}
              <div className="grid gap-6 md:grid-cols-[1.65fr_1fr] md:gap-10">
                <div className="space-y-3 text-[15px] leading-[1.55] text-[#e5e5e5]">
                  <p className="text-[13px] font-medium text-[#b3b3b3]">
                    {item.period}
                    {item.visibility === "private"
                      ? "  ·  Private repo (sanitized summary)"
                      : item.visibility === "public"
                        ? "  ·  Public repo"
                        : ""}
                  </p>
                  <p>{item.problem}</p>
                  <p className="text-[#d2d2d2]">{item.approach}</p>
                  <p className="text-white">{item.outcome}</p>
                </div>

                <dl className="space-y-2.5 text-[14px] leading-[1.45]">
                  <div>
                    <dt className="inline text-[#777777]">Role: </dt>
                    <dd className="inline text-[#e5e5e5]">{item.role}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[#777777]">Timeline: </dt>
                    <dd className="inline text-[#e5e5e5]">{item.period}</dd>
                  </div>
                  <div>
                    <dt className="inline text-[#777777]">Stack: </dt>
                    <dd className="inline text-[#e5e5e5]">
                      {item.stack.join(", ")}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Clean hairline-separated KPI row (no card boxes) */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/10 py-5 sm:grid-cols-4">
                {item.kpis.map((kpi) => (
                  <div key={kpi.label}>
                    <p className="text-[26px] font-extrabold leading-none tracking-[-0.02em] text-white tabular-nums">
                      {kpi.value}
                    </p>
                    <p className="mt-1 text-[13px] font-medium text-[#b3b3b3]">
                      {kpi.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Embedded slide deck PDF preview for case competitions */}
              {item.deckPdfPath && (
                <div>
                  <div className="mb-3 flex items-baseline justify-between">
                    <h3 className="text-[19px] font-semibold text-white">
                      Presentation deck
                    </h3>
                    {item.slideCount && (
                      <span className="text-[13px] text-[#808080]">
                        {item.slideCount} slides · PDF
                      </span>
                    )}
                  </div>
                  <div className="overflow-hidden rounded-[4px] bg-[#0f0f10]">
                    <iframe
                      src={`${item.deckPdfPath}#view=FitH&navpanes=0`}
                      title={`${item.title} presentation deck`}
                      className="h-[420px] w-full border-0 sm:h-[480px]"
                    />
                  </div>
                </div>
              )}

              {/* Episodes */}
              {item.episodes && item.episodes.length > 0 && (
                <div>
                  <h3 className="mb-3 text-[19px] font-semibold text-white">
                    Episodes
                  </h3>
                  <div className="divide-y divide-white/10">
                    {item.episodes.map((ep) => (
                      <div
                        key={ep.number}
                        className="flex items-start justify-between gap-4 py-4"
                      >
                        <div className="flex items-start gap-4">
                          <span className="w-6 shrink-0 text-[18px] font-medium text-[#808080] tabular-nums">
                            {Number(ep.number)}
                          </span>
                          <div>
                            <p className="text-[15px] font-semibold text-white">
                              {ep.title}
                            </p>
                            <p className="mt-1 text-[14px] leading-[1.45] text-[#b3b3b3]">
                              {ep.summary}
                            </p>
                          </div>
                        </div>
                        <span className="hidden shrink-0 text-[13px] text-[#808080] sm:inline">
                          {ep.tag}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Footer link */}
              {nextItem && (
                <div className="flex items-center justify-end border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onSelectItem(nextItem)}
                    className="nf-press text-[14px] font-semibold text-[#e5e5e5] hover:text-white"
                  >
                    Next: {nextItem.title} &rarr;
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
