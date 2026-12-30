"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, Play, Search } from "lucide-react";
import { OWNER } from "@/data/profile";
import { NetflixWordmark } from "@/components/NetflixWordmark";
import type { ViewerProfile } from "@/types/catalog";

interface NavbarProps {
  profile: ViewerProfile;
  shortlistCount: number;
  onSwitchProfile: () => void;
  onOpenSearch: () => void;
  onReplayIntro: () => void;
}

const NAV_LINKS = [
  { href: "#projects", label: "Projects", id: "projects" },
  { href: "#experience", label: "Experience", id: "experience" },
  { href: "#skills", label: "Skills", id: "skills" },
  { href: "#contact", label: "Contact", id: "contact" },
];

export function Navbar({
  profile,
  shortlistCount,
  onSwitchProfile,
  onOpenSearch,
  onReplayIntro,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("projects");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return { id: link.id, top: Number.POSITIVE_INFINITY };
        return { id: link.id, top: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-[#141414]"
          : "bg-gradient-to-b from-black/80 via-black/35 to-transparent"
      }`}
    >
      <div className="flex h-[68px] w-full items-center justify-between px-5 sm:px-[4vw]">
        <div className="flex items-center gap-3 sm:gap-6">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onSwitchProfile}
              aria-label={`Switch profile (currently ${profile.label})`}
              title={`Viewing as ${profile.label}`}
              className="nf-press flex h-9 w-9 items-center justify-center rounded-[4px] text-[#e5e5e5] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <a href="#top" aria-label={OWNER.fullName}>
              <NetflixWordmark size="sm" className="sm:hidden" />
              <NetflixWordmark size="md" className="hidden sm:block" />
            </a>
          </div>

          <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = scrolled && activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`text-[14px] transition-colors ${
                    isActive
                      ? "font-semibold text-white"
                      : "font-normal text-[#e5e5e5] hover:text-[#b3b3b3]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search portfolio"
            className="nf-press relative flex h-9 w-9 items-center justify-center text-white hover:text-[#b3b3b3]"
          >
            <Search className="h-5 w-5" />
            {shortlistCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E50914] px-1 text-[10px] font-bold text-white tabular-nums">
                {shortlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            aria-label="Replay intro animation"
            title="Replay intro"
            className="nf-press hidden h-9 w-9 items-center justify-center text-[#e5e5e5] hover:text-white lg:flex"
          >
            <Play className="h-4 w-4 fill-current" />
          </button>

          <a
            href={OWNER.cvPdfPath}
            download="Yash-Desai-CV.pdf"
            className="hidden text-[14px] font-medium text-[#e5e5e5] transition-colors hover:text-white sm:inline"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={onSwitchProfile}
            aria-label={`Viewing as ${profile.label}. Switch profile.`}
            className="nf-press flex h-8 w-8 items-center justify-center rounded-[4px] font-display-condensed text-[19px] leading-none text-white"
            style={{ backgroundColor: profile.tileBg }}
          >
            {profile.initial}
          </button>
        </div>
      </div>
    </header>
  );
}
