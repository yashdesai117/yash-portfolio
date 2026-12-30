import { OWNER } from "@/data/profile";

interface ContactBannerProps {
  onReplayIntro: () => void;
}

/**
 * Clean flat Netflix #181818 closing contact block + understated single-line footer.
 * Resume downloads Yash's exact original 1-page PDF CV.
 */
export function ContactBanner({ onReplayIntro }: ContactBannerProps) {
  return (
    <>
      <section
        id="contact"
        className="scroll-mt-24 px-5 pt-10 pb-8 sm:px-[4vw]"
      >
        <div className="rounded-[6px] bg-[#181818] p-7 sm:p-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[4px] bg-[#E50914] sm:h-24 sm:w-24">
              <span className="font-display-condensed text-[44px] leading-none text-white sm:text-[52px]">
                {OWNER.monogram}
              </span>
            </div>

            <div className="min-w-0">
              <h2 className="text-[28px] font-bold leading-tight text-white sm:text-[34px]">
                Get in touch
              </h2>
              <p className="mt-1 text-[15px] text-[#b3b3b3]">
                {OWNER.phone} &middot; Open to growth, strategy, and AI product roles.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${OWNER.email}`}
                  className="nf-press inline-flex h-11 items-center rounded-[4px] bg-[#E50914] px-6 text-[15px] font-bold text-white hover:bg-[#c11119]"
                >
                  {OWNER.email}
                </a>
                <a
                  href={OWNER.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nf-press inline-flex h-11 items-center rounded-[4px] bg-[#2a2a2a] px-5 text-[14px] font-semibold text-white hover:bg-[#3a3a3a]"
                >
                  GitHub
                </a>
                <a
                  href={OWNER.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nf-press inline-flex h-11 items-center rounded-[4px] bg-[#2a2a2a] px-5 text-[14px] font-semibold text-white hover:bg-[#3a3a3a]"
                >
                  LinkedIn
                </a>
                <a
                  href={OWNER.cvPdfPath}
                  download="Yash-Desai-CV.pdf"
                  className="nf-press inline-flex h-11 items-center rounded-[4px] bg-[#2a2a2a] px-5 text-[14px] font-semibold text-white hover:bg-[#3a3a3a]"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mt-6 border-t border-white/10 pb-24 md:pb-8">
        <div className="flex flex-col items-start justify-between gap-3 px-5 py-7 text-[13px] text-[#808080] sm:flex-row sm:items-center sm:px-[4vw]">
          <p>&copy; 2026 Yash Desai</p>
          <button
            type="button"
            onClick={onReplayIntro}
            className="text-[#b3b3b3] transition-colors hover:text-white"
          >
            Replay intro
          </button>
        </div>
      </footer>
    </>
  );
}
