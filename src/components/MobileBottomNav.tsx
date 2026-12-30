"use client";

import { useEffect, useState } from "react";
import { Briefcase, Clapperboard, Mail, Search } from "lucide-react";

interface MobileBottomNavProps {
  onOpenSearch: () => void;
  shortlistCount: number;
}

const SECTION_IDS = ["projects", "experience", "contact"] as const;

export function MobileBottomNav({
  onOpenSearch,
  shortlistCount,
}: MobileBottomNavProps) {
  const [active, setActive] = useState<(typeof SECTION_IDS)[number]>("projects");

  useEffect(() => {
    const onScroll = () => {
      const candidates = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        if (!el) return { id, dist: Number.POSITIVE_INFINITY };
        return { id, dist: Math.abs(el.getBoundingClientRect().top - 120) };
      });
      candidates.sort((a, b) => a.dist - b.dist);
      if (candidates[0]) setActive(candidates[0].id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#141414] px-2 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="mx-auto grid h-16 max-w-md grid-cols-4 items-center">
        <a
          href="#projects"
          onClick={() => setActive("projects")}
          className={`flex flex-col items-center justify-center gap-1 text-[12px] font-medium transition-colors ${
            active === "projects" ? "text-white" : "text-[#808080] hover:text-white"
          }`}
        >
          <Clapperboard
            className={`h-4.5 w-4.5 ${active === "projects" ? "text-[#E50914]" : ""}`}
          />
          Projects
        </a>
        <a
          href="#experience"
          onClick={() => setActive("experience")}
          className={`flex flex-col items-center justify-center gap-1 text-[12px] font-medium transition-colors ${
            active === "experience" ? "text-white" : "text-[#808080] hover:text-white"
          }`}
        >
          <Briefcase
            className={`h-4.5 w-4.5 ${active === "experience" ? "text-[#E50914]" : ""}`}
          />
          Experience
        </a>
        <button
          type="button"
          onClick={onOpenSearch}
          className="relative flex flex-col items-center justify-center gap-1 text-[12px] font-medium text-[#808080] hover:text-white"
        >
          <Search className="h-4.5 w-4.5" />
          Search
          {shortlistCount > 0 && (
            <span className="absolute right-5 top-1.5 h-2 w-2 rounded-full bg-[#E50914]" />
          )}
        </button>
        <a
          href="#contact"
          onClick={() => setActive("contact")}
          className={`flex flex-col items-center justify-center gap-1 text-[12px] font-medium transition-colors ${
            active === "contact" ? "text-white" : "text-[#808080] hover:text-white"
          }`}
        >
          <Mail
            className={`h-4.5 w-4.5 ${active === "contact" ? "text-[#E50914]" : ""}`}
          />
          Contact
        </a>
      </div>
    </nav>
  );
}
