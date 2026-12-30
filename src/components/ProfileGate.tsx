"use client";

import { motion } from "framer-motion";
import { OWNER, VIEWER_PROFILES } from "@/data/profile";
import { NetflixWordmark } from "@/components/NetflixWordmark";
import type { ViewerProfileId } from "@/types/catalog";

interface ProfileGateProps {
  onSelect: (id: ViewerProfileId) => void;
}

/**
 * Pure Netflix "Who's watching?" screen: flat #141414 canvas, arched red Bebas Neue
 * wordmark, crisp 4px solid-color avatar tiles, zero neon glow orbs, solid white hover border.
 */
export function ProfileGate({ onSelect }: ProfileGateProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="flex min-h-screen w-full flex-col bg-[#141414] text-white"
      aria-label="Choose viewer profile"
    >
      <header className="flex h-[72px] items-center justify-between px-6 sm:px-[4vw]">
        <NetflixWordmark size="md" text={OWNER.wordmark} />
        <button
          type="button"
          onClick={() => onSelect("recruiter")}
          className="text-sm font-medium text-[#b3b3b3] transition-colors hover:text-white"
        >
          Skip
        </button>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center px-6 pb-20">
        <h1 className="mb-10 text-center text-[32px] font-medium tracking-[-0.015em] text-white sm:mb-12 sm:text-[50px]">
          Who&apos;s watching?
        </h1>

        <div className="grid grid-cols-2 gap-6 sm:flex sm:flex-wrap sm:justify-center sm:gap-8">
          {VIEWER_PROFILES.map((profile) => (
            <button
              key={profile.id}
              type="button"
              onClick={() => onSelect(profile.id)}
              className="group nf-press flex flex-col items-center gap-3 focus-visible:outline-none"
            >
              <div
                className="flex h-[128px] w-[128px] items-center justify-center rounded-[4px] border-[3px] border-transparent transition-colors duration-150 group-hover:border-white group-focus-visible:border-white sm:h-[152px] sm:w-[152px]"
                style={{ backgroundColor: profile.tileBg }}
              >
                <span className="font-display-condensed text-[72px] leading-none text-white sm:text-[84px]">
                  {profile.initial}
                </span>
              </div>
              <span className="text-[15px] font-normal text-[#808080] transition-colors group-hover:text-white group-focus-visible:text-white sm:text-[18px]">
                {profile.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
