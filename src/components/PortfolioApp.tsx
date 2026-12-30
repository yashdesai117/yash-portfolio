"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ALL_ITEMS,
  CASE_COMPS,
  CREDENTIALS,
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  sortByProfile,
  VENTURES,
} from "@/data/catalog";
import { ALL_SKILLS, VIEWER_PROFILES } from "@/data/profile";
import {
  readIntroSeen,
  readShortlist,
  readStoredProfile,
  writeIntroSeen,
  writeShortlist,
  writeStoredProfile,
} from "@/lib/storage";
import { IntroReveal } from "@/components/IntroReveal";
import { ProfileGate } from "@/components/ProfileGate";
import { Navbar } from "@/components/Navbar";
import { HeroBillboard } from "@/components/HeroBillboard";
import { CarouselRow } from "@/components/CarouselRow";
import { PosterCard } from "@/components/PosterCard";
import { LandscapeCard } from "@/components/LandscapeCard";
import { TitleModal } from "@/components/TitleModal";
import { SearchOverlay } from "@/components/SearchOverlay";
import { ContactBanner } from "@/components/ContactBanner";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import type { CatalogItem, ViewerProfileId } from "@/types/catalog";

const emptySubscribe = () => () => {};

export function PortfolioApp() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) {
    return <main className="min-h-screen bg-[#141414]" />;
  }

  return <PortfolioClient />;
}

function PortfolioClient() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !readIntroSeen());
  const [introRunId, setIntroRunId] = useState(0);
  const [profileId, setProfileId] = useState<ViewerProfileId | null>(() =>
    readStoredProfile()
  );
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState("");
  const [shortlist, setShortlist] = useState<string[]>(() => readShortlist());

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchInitialQuery("");
        setSearchOpen((prev) => !prev);
      } else if (
        e.key === "/" &&
        !searchOpen &&
        !selectedItem &&
        !(e.target instanceof HTMLInputElement) &&
        !(e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        setSearchInitialQuery("");
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, selectedItem]);

  const handleIntroComplete = useCallback(() => {
    writeIntroSeen();
    setShowIntro(false);
  }, []);

  const handleSelectProfile = useCallback((id: ViewerProfileId) => {
    setProfileId(id);
    writeStoredProfile(id);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleSwitchProfile = useCallback(() => {
    setProfileId(null);
    writeStoredProfile(null);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const handleToggleSave = useCallback((slug: string) => {
    setShortlist((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      writeShortlist(next);
      return next;
    });
  }, []);

  const handleOpenSearchWithQuery = useCallback((q = "") => {
    setSearchInitialQuery(q);
    setSearchOpen(true);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroRunId((n) => n + 1);
    setShowIntro(true);
  }, []);

  const activeProfile = useMemo(
    () =>
      VIEWER_PROFILES.find((p) => p.id === profileId) ?? VIEWER_PROFILES[0],
    [profileId]
  );

  const orderedProjects = useMemo(
    () => sortByProfile(PROJECTS, activeProfile.id, activeProfile.priorityOrder),
    [activeProfile]
  );

  const orderedExperience = useMemo(
    () => sortByProfile(EXPERIENCE, activeProfile.id, activeProfile.priorityOrder),
    [activeProfile]
  );

  const orderedVentures = useMemo(
    () => sortByProfile(VENTURES, activeProfile.id, activeProfile.priorityOrder),
    [activeProfile]
  );

  const sectionNodes: Record<
    (typeof activeProfile.sectionOrder)[number],
    React.ReactNode
  > = {
    projects: (
      <CarouselRow key="projects" id="projects" title="Projects">
        {orderedProjects.map((item, idx) => (
          <PosterCard
            key={item.slug}
            item={item}
            isFirst={idx === 0}
            isLast={idx === orderedProjects.length - 1}
            saved={shortlist.includes(item.slug)}
            onOpen={setSelectedItem}
            onToggleSave={handleToggleSave}
          />
        ))}
      </CarouselRow>
    ),
    experience: (
      <CarouselRow key="experience" id="experience" title="Experience">
        {orderedExperience.map((item, idx) => (
          <LandscapeCard
            key={item.slug}
            item={item}
            isFirst={idx === 0}
            isLast={idx === orderedExperience.length - 1}
            onOpen={setSelectedItem}
          />
        ))}
      </CarouselRow>
    ),
    casecomps: (
      <CarouselRow
        key="casecomps"
        id="casecomps"
        title="Corporate case competitions"
      >
        {CASE_COMPS.map((item, idx) => (
          <LandscapeCard
            key={item.slug}
            item={item}
            isFirst={idx === 0}
            isLast={idx === CASE_COMPS.length - 1}
            onOpen={setSelectedItem}
          />
        ))}
      </CarouselRow>
    ),
    ventures: (
      <CarouselRow key="ventures" id="ventures" title="Live projects & ventures">
        {orderedVentures.map((item, idx) => (
          <LandscapeCard
            key={item.slug}
            item={item}
            isFirst={idx === 0}
            isLast={idx === orderedVentures.length - 1}
            onOpen={setSelectedItem}
          />
        ))}
      </CarouselRow>
    ),
    skills: (
      <section
        key="skills"
        id="skills"
        className="scroll-mt-20 px-5 py-6 sm:px-[4vw] sm:py-8"
      >
        <h2 className="mb-3.5 text-[19px] font-semibold tracking-[-0.015em] text-[#e5e5e5] sm:text-[23px]">
          Skills &amp; tools
        </h2>
        <div className="flex flex-wrap gap-2">
          {ALL_SKILLS.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => handleOpenSearchWithQuery(skill)}
              className="nf-press rounded-[4px] bg-[#232323] px-3.5 py-2 text-[14px] font-medium text-[#e5e5e5] hover:bg-[#333333] hover:text-white"
            >
              {skill}
            </button>
          ))}
        </div>
      </section>
    ),
    education: (
      <CarouselRow key="education" id="education" title="Education">
        {EDUCATION.map((item, idx) => (
          <LandscapeCard
            key={item.slug}
            item={item}
            isFirst={idx === 0}
            isLast={idx === EDUCATION.length - 1}
            onOpen={setSelectedItem}
          />
        ))}
      </CarouselRow>
    ),
    credentials: (
      <CarouselRow
        key="credentials"
        id="credentials"
        title="Leadership & achievements"
      >
        {CREDENTIALS.map((item, idx) => (
          <LandscapeCard
            key={item.slug}
            item={item}
            isFirst={idx === 0}
            isLast={idx === CREDENTIALS.length - 1}
            onOpen={setSelectedItem}
          />
        ))}
      </CarouselRow>
    ),
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <IntroReveal
        key={introRunId}
        visible={showIntro}
        onComplete={handleIntroComplete}
      />

      <AnimatePresence mode="wait">
        {!profileId ? (
          <ProfileGate key="gate" onSelect={handleSelectProfile} />
        ) : (
          <main key="catalog" className="min-h-screen bg-[#141414]">
            <Navbar
              profile={activeProfile}
              shortlistCount={shortlist.length}
              onSwitchProfile={handleSwitchProfile}
              onOpenSearch={() => handleOpenSearchWithQuery("")}
              onReplayIntro={handleReplayIntro}
            />

            <HeroBillboard
              profile={activeProfile}
              onMoreInfo={() => setSelectedItem(orderedProjects[0])}
            />

            <div className="relative z-10 -mt-10">
              {activeProfile.sectionOrder.map((key) => sectionNodes[key])}
            </div>

            <ContactBanner onReplayIntro={handleReplayIntro} />

            <MobileBottomNav
              onOpenSearch={() => handleOpenSearchWithQuery("")}
              shortlistCount={shortlist.length}
            />
          </main>
        )}
      </AnimatePresence>

      <TitleModal
        item={selectedItem}
        saved={selectedItem ? shortlist.includes(selectedItem.slug) : false}
        onClose={() => setSelectedItem(null)}
        onSelectItem={setSelectedItem}
        onToggleSave={handleToggleSave}
      />

      <SearchOverlay
        open={searchOpen}
        items={ALL_ITEMS}
        shortlist={shortlist}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchOpen(false)}
        onSelectItem={setSelectedItem}
        onToggleSave={handleToggleSave}
      />
    </div>
  );
}
