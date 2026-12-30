"use client";

import { useRef, useState } from "react";
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react";

interface TrailerPlayerProps {
  src: string;
  poster?: string;
  title: string;
}

/**
 * Unobstructed 16:9 Netflix-style trailer player with autoplay (muted),
 * 1-click unmute, play/pause, scrubbable crimson progress bar, and fullscreen.
 */
export function TrailerPlayer({ src, poster, title }: TrailerPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const nextMuted = !muted;
    v.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && v.paused) {
      void v.play();
      setPlaying(true);
    }
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      void v.requestFullscreen();
    }
  };

  const handleScrub = (e: React.MouseEvent<HTMLDivElement>) => {
    const v = videoRef.current;
    if (!v || !v.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * v.duration;
    setProgress(ratio * 100);
  };

  return (
    <div className="group/trailer relative aspect-video w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={`${title} launch trailer`}
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration > 0) {
            setProgress((v.currentTime / v.duration) * 100);
          }
        }}
        className="h-full w-full cursor-pointer object-contain bg-black"
      />

      {/* Subtle bottom vignette solely for legibility of corner controls */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
      />

      {/* Corner trailer controls */}
      <div className="absolute right-4 bottom-4 z-20 flex items-center gap-2 sm:right-5 sm:bottom-5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause trailer" : "Play trailer"}
          className="nf-press flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/70 text-white hover:border-white hover:bg-black/90"
        >
          {playing ? (
            <Pause className="h-4 w-4 fill-white" />
          ) : (
            <Play className="h-4 w-4 fill-white" />
          )}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute trailer" : "Mute trailer"}
          className="nf-press flex h-9 items-center gap-1.5 rounded-full border border-white/40 bg-black/70 px-3 text-xs font-semibold text-white hover:border-white hover:bg-black/90"
        >
          {muted ? (
            <>
              <VolumeX className="h-4 w-4" />
              <span className="hidden sm:inline">Unmute</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4" />
              <span className="hidden sm:inline">Sound on</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleFullscreen}
          aria-label="Watch trailer fullscreen"
          className="nf-press flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/70 text-white hover:border-white hover:bg-black/90"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      {/* Scrubbable Netflix crimson progress bar */}
      <div
        role="progressbar"
        aria-label="Trailer playback progress"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        onClick={handleScrub}
        className="absolute inset-x-0 bottom-0 z-20 h-1.5 cursor-pointer bg-white/20 transition-all hover:h-2"
      >
        <div
          className="h-full bg-[#E50914] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
