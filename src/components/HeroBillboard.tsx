"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Info, Play } from "lucide-react";
import { OWNER } from "@/data/profile";
import type { ViewerProfile } from "@/types/catalog";

interface HeroBillboardProps {
  profile: ViewerProfile;
  onMoreInfo: () => void;
}

/**
 * Authentic Netflix billboard proportions:
 * Real backdrop fading into #141414 canvas, zero neon blur blobs, zero eyebrow pills,
 * solid #FFFFFF primary CTA + solid #6D6D6EB3 secondary CTA with sharp 4px corners.
 */
export function HeroBillboard({ profile, onMoreInfo }: HeroBillboardProps) {
  return (
    <section
      id="top"
      className="relative flex min-h-[76svh] w-full items-end overflow-hidden bg-[#141414] pb-20 pt-28 sm:min-h-[82svh] sm:items-center sm:pb-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src={OWNER.heroBackdrop}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-right opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/78 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#141414] via-[#141414]/75 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/65 to-transparent" />
      </div>

      <div className="relative z-10 w-full px-5 sm:px-[4vw]">
        <motion.div
          key={profile.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[640px]"
        >
          <p className="text-[14px] font-medium text-[#b3b3b3] sm:text-[15px]">
            ShopDeck &middot; IIFT MBA &middot; India
          </p>

          <h1 className="mt-2 text-[44px] font-extrabold leading-[1.06] tracking-[-0.025em] text-white sm:text-[64px] lg:text-[76px]">
            {OWNER.fullName}
          </h1>

          <p className="mt-4 text-[18px] font-semibold leading-[1.3] text-white sm:text-[22px]">
            {profile.heroTagline}
          </p>

          <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.55] text-[#d2d2d2] sm:text-[16px]">
            {profile.heroBio}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="nf-press inline-flex h-12 items-center justify-center gap-2.5 rounded-[4px] bg-white px-7 text-[16px] font-bold text-black hover:bg-white/80"
            >
              <Play className="h-5 w-5 fill-black" />
              View Projects
            </a>

            <button
              type="button"
              onClick={onMoreInfo}
              className="nf-press inline-flex h-12 items-center justify-center gap-2.5 rounded-[4px] bg-[rgba(109,109,110,0.7)] px-7 text-[16px] font-bold text-white hover:bg-[rgba(109,109,110,0.48)]"
            >
              <Info className="h-5 w-5" />
              More Info
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
