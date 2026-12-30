"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { NetflixWordmark } from "@/components/NetflixWordmark";

interface IntroRevealProps {
  visible: boolean;
  onComplete: () => void;
  /** Drop a Kapwing export at public/video/intro.mp4 and pass customVideoSrc="/video/intro.mp4" */
  customVideoSrc?: string;
}

/**
 * Synthesizes a deep cinema bass swell ("ta-dum" cadence) only after user clicks Sound.
 */
function playCinemaChord(): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.exponentialRampToValueAtTime(0.3, now + 0.035);
    master.gain.exponentialRampToValueAtTime(0.16, now + 0.36);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    master.connect(ctx.destination);

    // Hit 1
    const sub1 = ctx.createOscillator();
    sub1.type = "sine";
    sub1.frequency.setValueAtTime(70, now);
    sub1.frequency.exponentialRampToValueAtTime(36, now + 0.24);
    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.75, now);
    g1.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    sub1.connect(g1).connect(master);
    sub1.start(now);
    sub1.stop(now + 0.3);

    // Hit 2 resonant chord
    [65.41, 98.0, 130.81, 196.0].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx < 2 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, now + 0.2);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(idx < 2 ? 250 : 820, now + 0.2);
      filter.frequency.exponentialRampToValueAtTime(140, now + 2.15);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + 0.19);
      g.gain.exponentialRampToValueAtTime(idx < 2 ? 0.2 : 0.07, now + 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(filter).connect(g).connect(master);
      osc.start(now + 0.19);
      osc.stop(now + 2.25);
    });
  } catch {
    // Audio unavailable
  }
}

export function IntroReveal({
  visible,
  onComplete,
  customVideoSrc,
}: IntroRevealProps) {
  const prefersReduced = useReducedMotion();
  const [stage, setStage] = useState<"ribbon" | "wordmark">("ribbon");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const completedRef = useRef(false);

  const finish = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!visible) {
      completedRef.current = false;
      return;
    }

    if (prefersReduced) {
      const t = window.setTimeout(finish, 300);
      return () => window.clearTimeout(t);
    }

    if (customVideoSrc && !videoFailed) return;

    const t0 = window.setTimeout(() => setStage("ribbon"), 0);
    const t1 = window.setTimeout(() => setStage("wordmark"), 1250);
    const t2 = window.setTimeout(finish, 2850);

    return () => {
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible, prefersReduced, customVideoSrc, videoFailed, finish]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finish();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, finish]);

  const handleToggleSound = () => {
    if (!soundEnabled) {
      setSoundEnabled(true);
      playCinemaChord();
    } else {
      setSoundEnabled(false);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Yash Desai intro logo reveal"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
        >
          {customVideoSrc && !videoFailed ? (
            <video
              src={customVideoSrc}
              autoPlay
              muted={!soundEnabled}
              playsInline
              onEnded={finish}
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <>
              {/* Stage 1: Crisp architectural crimson ribbon folding into a "Y" and sweeping into camera */}
              <AnimatePresence>
                {stage === "ribbon" && (
                  <motion.div
                    key="y-ribbon"
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1.04, opacity: 1 }}
                    exit={{ scale: 3.4, opacity: 0 }}
                    transition={{
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="relative flex items-center justify-center"
                  >
                    <svg
                      width="176"
                      height="216"
                      viewBox="0 0 180 220"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="ydLeftFace" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#ff1f2d" />
                          <stop offset="100%" stopColor="#b20710" />
                        </linearGradient>
                        <linearGradient id="ydRightFace" x1="1" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#99060e" />
                          <stop offset="100%" stopColor="#5c0307" />
                        </linearGradient>
                        <linearGradient id="ydStemFace" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#e50914" />
                          <stop offset="100%" stopColor="#80040b" />
                        </linearGradient>
                      </defs>

                      {/* Center vertical pillar */}
                      <motion.path
                        d="M70 104 L110 104 L110 206 L70 206 Z"
                        fill="url(#ydStemFace)"
                        initial={{ scaleY: 0, transformOrigin: "90px 206px" }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      />
                      {/* Right shadow ribbon */}
                      <motion.path
                        d="M132 14 L170 14 L110 120 L70 120 Z"
                        fill="url(#ydRightFace)"
                        initial={{ scaleY: 0, opacity: 0, transformOrigin: "120px 120px" }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{ duration: 0.48, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                      />
                      {/* Left front ribbon */}
                      <motion.path
                        d="M10 14 L48 14 L110 120 L70 120 Z"
                        fill="url(#ydLeftFace)"
                        initial={{ scaleY: 0, opacity: 0, transformOrigin: "50px 14px" }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{ duration: 0.46, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Stage 2: Authentic arched Bebas Neue YASH DESAI wordmark */}
              <AnimatePresence>
                {stage === "wordmark" && (
                  <motion.div
                    key="arched-wordmark"
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.04 }}
                    transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center justify-center px-6"
                  >
                    <NetflixWordmark
                      size="hero"
                      className="h-auto w-[280px] sm:w-[440px] md:w-[540px]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}

          {/* Crisp restrained bottom controls */}
          <div className="absolute right-6 bottom-6 z-30 flex items-center gap-2.5 sm:right-10 sm:bottom-8">
            <button
              type="button"
              onClick={handleToggleSound}
              aria-label={soundEnabled ? "Mute intro sound" : "Enable intro sound"}
              className="nf-press flex h-9 items-center gap-1.5 rounded-[4px] bg-[#262626] px-3 text-xs font-medium text-white/90 hover:bg-[#383838]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? "Sound on" : "Sound"}
              </span>
            </button>
            <button
              type="button"
              onClick={finish}
              className="nf-press h-9 rounded-[4px] bg-white px-4 text-xs font-semibold text-black hover:bg-white/85"
            >
              Skip
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
