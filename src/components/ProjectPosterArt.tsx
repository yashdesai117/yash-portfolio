import Image from "next/image";

interface ProjectPosterArtProps {
  slug: string;
  posterImage?: string;
  accentHex: string;
  alt: string;
  title?: string;
  year?: string;
}

const EDITORIAL_PALETTES: Record<
  string,
  { bg: string; band: string; mark: string; ink: string }
> = {
  "jobpilot-saas": {
    bg: "#101b2c",
    band: "#1d4ed8",
    mark: "JP",
    ink: "#e6f0ff",
  },
  deckly: {
    bg: "#1c1c1e",
    band: "#52525b",
    mark: "DK",
    ink: "#f4f4f5",
  },
  "growthx-ai": {
    bg: "#24130f",
    band: "#b91c1c",
    mark: "GX",
    ink: "#ffece9",
  },
  paisatrack: {
    bg: "#1d1a14",
    band: "#92711b",
    mark: "PT",
    ink: "#fbf5e4",
  },
  "ey-techathon-kubero": {
    bg: "#26230f",
    band: "#ca8a04",
    mark: "EY",
    ink: "#fef9c3",
  },
  "tcpl-tata-sampann": {
    bg: "#132619",
    band: "#16a34a",
    mark: "TC",
    ink: "#dcfce7",
  },
  "bajaj-atom-fantastic-four": {
    bg: "#111c33",
    band: "#2563eb",
    mark: "FF",
    ink: "#dbeafe",
  },
  "samsung-edge-arena": {
    bg: "#102030",
    band: "#0284c7",
    mark: "SE",
    ink: "#e0f2fe",
  },
  "schneider-volt-msme": {
    bg: "#0d261a",
    band: "#059669",
    mark: "SV",
    ink: "#d1fae5",
  },
};

/**
 * Real generated photography where available; otherwise flat-matte editorial
 * key-art plates (zero neon glow orbs, zero blurry gradients, zero AI SVG slop).
 */
export function ProjectPosterArt({
  slug,
  posterImage,
  accentHex,
  alt,
  year,
}: ProjectPosterArtProps) {
  if (posterImage) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#181818]">
        <Image
          src={posterImage}
          alt={alt}
          fill
          sizes="(max-width: 640px) 180px, 220px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-105"
        />
        {/* Strong bottom black shaded gradient so white poster text always pops */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.28) 42%, rgba(0,0,0,0.84) 76%, rgba(0,0,0,0.96) 100%)",
          }}
        />
      </div>
    );
  }

  const plate = EDITORIAL_PALETTES[slug] ?? {
    bg: "#181818",
    band: accentHex,
    mark: slug.slice(0, 2).toUpperCase(),
    ink: "#ffffff",
  };

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden"
      style={{ backgroundColor: plate.bg }}
    >
      <div className="h-[4px] w-full" style={{ backgroundColor: plate.band }} />

      <div className="relative flex flex-1 items-start justify-between px-3.5 pt-3">
        <span
          className="font-display-condensed select-none text-[104px] leading-[0.82] tracking-[-0.02em] opacity-90 sm:text-[116px]"
          style={{ color: plate.band }}
        >
          {plate.mark}
        </span>
        <span
          className="mt-1 text-[11px] font-semibold tracking-[0.06em] uppercase opacity-55"
          style={{ color: plate.ink }}
        >
          {year ?? "26"}
        </span>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-[56%]"
        style={{
          background: `linear-gradient(to top, ${plate.bg} 58%, rgba(20,20,20,0) 100%)`,
        }}
      />
    </div>
  );
}
