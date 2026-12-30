import { OWNER } from "@/data/profile";

interface NetflixWordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "hero";
  text?: string;
}

const SIZE_CONFIG = {
  sm: { width: 118, height: 30, fontSize: 30, viewBox: "0 0 180 44" },
  md: { width: 146, height: 36, fontSize: 36, viewBox: "0 0 210 50" },
  lg: { width: 176, height: 42, fontSize: 40, viewBox: "0 0 240 54" },
  hero: { width: 520, height: 120, fontSize: 108, viewBox: "0 0 600 132" },
};

/**
 * Arched tall-condensed wordmark modeled on Netflix's theater-marquee curve
 * using Bebas Neue (closest free display match) + subtle convex bottom arc.
 * Zero glow/shadow slop — pure flat #E50914 ink.
 */
export function NetflixWordmark({
  className = "",
  size = "md",
  text = OWNER.wordmark,
}: NetflixWordmarkProps) {
  const cfg = SIZE_CONFIG[size];
  const [, , vbW, vbH] = cfg.viewBox.split(" ").map(Number);
  const clipId = `nf-arc-${size}`;

  // Gentle convex bottom arch: center letters sit slightly higher than outer edges
  const archDepth = Math.round(vbH * 0.14);
  const baselineY = Math.round(vbH * 0.84);
  const archPath = `M 0 0 L ${vbW} 0 L ${vbW} ${vbH} Q ${vbW / 2} ${vbH - archDepth * 2} 0 ${vbH} Z`;

  return (
    <svg
      width={cfg.width}
      height={cfg.height}
      viewBox={cfg.viewBox}
      role="img"
      aria-label={text}
      className={`block shrink-0 ${className}`}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={archPath} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <text
          x={vbW / 2}
          y={baselineY}
          textAnchor="middle"
          fill="#E50914"
          style={{
            fontFamily: 'var(--font-bebas-neue), "Bebas Neue", Impact, sans-serif',
            fontSize: `${cfg.fontSize}px`,
            letterSpacing: "0.04em",
            fontWeight: 400,
          }}
        >
          {text}
        </text>
      </g>
    </svg>
  );
}
