import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  ExternalLink,
} from "lucide-react";
import { ALL_ITEMS, getItemBySlug, getNextItem } from "@/data/catalog";
import { OWNER } from "@/data/profile";
import { ProjectPosterArt } from "@/components/ProjectPosterArt";
import { NetflixWordmark } from "@/components/NetflixWordmark";
import { TrailerPlayer } from "@/components/TrailerPlayer";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) return { title: "Title Not Found" };
  return {
    title: `${item.title} | ${OWNER.fullName}`,
    description: item.shortSummary,
    openGraph: {
      title: `${item.title} | ${OWNER.fullName}`,
      description: item.shortSummary,
      images: [item.posterImage ?? OWNER.heroBackdrop],
    },
  };
}

export default async function TitleDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const item = getItemBySlug(slug);
  if (!item) notFound();

  const nextItem = getNextItem(item.slug);
  const orgLine =
    item.location &&
    item.organization &&
    item.organization.includes(item.location)
      ? item.organization
      : item.location &&
          item.organization &&
          item.location.startsWith(item.organization)
        ? item.location
        : item.location &&
            item.organization &&
            item.location !== item.organization
          ? `${item.organization} · ${item.location}`
          : item.organization ?? item.period;

  return (
    <main className="min-h-screen bg-[#141414] text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#141414]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#b3b3b3] transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Link>
          <Link href="/" aria-label={OWNER.fullName}>
            <NetflixWordmark size="sm" />
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 pt-8 pb-16 sm:px-8">
        <div className="overflow-hidden rounded-[6px] bg-[#181818]">
          {item.trailerVideoPath ? (
            <div>
              <TrailerPlayer
                src={item.trailerVideoPath}
                poster={item.posterImage}
                title={item.title}
              />
              <div className="border-b border-white/10 px-5 py-6 sm:px-10 sm:py-7">
                <h1 className="text-[28px] font-extrabold leading-[1.12] tracking-[-0.02em] text-white sm:text-[40px]">
                  {item.title}
                </h1>
                <p className="mt-1 text-[15px] text-[#b3b3b3]">{orgLine}</p>

                {item.links && item.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-bold text-black hover:bg-white/80"
                      >
                        {link.kind === "releases" ? (
                          <Download className="h-4 w-4" />
                        ) : (
                          <ExternalLink className="h-4 w-4" />
                        )}
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="relative h-[240px] w-full overflow-hidden bg-[#111] sm:h-[320px]">
              {item.kind === "project" ? (
                <ProjectPosterArt
                  slug={item.slug}
                  posterImage={item.posterImage}
                  accentHex={item.accentHex}
                  alt={item.title}
                  year={item.period.slice(-2)}
                />
              ) : (
                <div className="h-full w-full bg-[#202022]" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/50 to-transparent" />

              <div className="absolute inset-x-5 bottom-6 sm:inset-x-10 sm:bottom-8">
                <h1 className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white sm:text-[46px]">
                  {item.title}
                </h1>
                <p className="mt-1 text-[15px] text-[#b3b3b3]">{orgLine}</p>

                {(item.deckPdfPath || (item.links && item.links.length > 0)) && (
                  <div className="mt-5 flex flex-wrap gap-3">
                    {item.deckPdfPath && (
                      <a
                        href={item.deckPdfPath}
                        download
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-bold text-black hover:bg-white/80"
                      >
                        <Download className="h-4 w-4" />
                        Download deck
                      </a>
                    )}
                    {item.deckPdfPath && (
                      <a
                        href={item.deckPdfPath}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-[rgba(109,109,110,0.6)] px-5 text-[14px] font-semibold text-white hover:bg-[rgba(109,109,110,0.4)]"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Open PDF
                      </a>
                    )}
                    {item.links?.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nf-press inline-flex h-10 items-center gap-2 rounded-[4px] bg-white px-5 text-[14px] font-bold text-black hover:bg-white/80"
                      >
                        {link.kind === "releases" ? (
                          <Download className="h-4 w-4" />
                        ) : (
                          <ExternalLink className="h-4 w-4" />
                        )}
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="space-y-8 p-5 sm:p-10">
            <div className="grid gap-6 md:grid-cols-[1.65fr_1fr] md:gap-10">
              <div className="space-y-3 text-[15px] leading-[1.6] text-[#e5e5e5]">
                <p className="text-[13px] text-[#b3b3b3]">
                  {item.period}
                  {item.visibility === "private"
                    ? "  ·  Private repo (sanitized summary)"
                    : item.visibility === "public"
                      ? "  ·  Public repo"
                      : ""}
                </p>
                <p>{item.problem}</p>
                <p className="text-[#d2d2d2]">{item.approach}</p>
                <p className="text-white">{item.outcome}</p>
              </div>

              <dl className="space-y-2.5 text-[14px] leading-[1.45]">
                <div>
                  <dt className="inline text-[#777777]">Role: </dt>
                  <dd className="inline text-[#e5e5e5]">{item.role}</dd>
                </div>
                <div>
                  <dt className="inline text-[#777777]">Timeline: </dt>
                  <dd className="inline text-[#e5e5e5]">{item.period}</dd>
                </div>
                <div>
                  <dt className="inline text-[#777777]">Stack: </dt>
                  <dd className="inline text-[#e5e5e5]">
                    {item.stack.join(", ")}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/10 py-6 sm:grid-cols-4">
              {item.kpis.map((kpi) => (
                <div key={kpi.label}>
                  <p className="text-[26px] font-extrabold leading-none text-white tabular-nums sm:text-[30px]">
                    {kpi.value}
                  </p>
                  <p className="mt-1.5 text-[13px] font-medium text-[#b3b3b3]">
                    {kpi.label}
                  </p>
                </div>
              ))}
            </div>

            {item.deckPdfPath && (
              <div>
                <div className="mb-3 flex items-baseline justify-between">
                  <h2 className="text-[20px] font-semibold text-white">
                    Presentation deck
                  </h2>
                  {item.slideCount && (
                    <span className="text-[13px] text-[#808080]">
                      {item.slideCount} slides · PDF
                    </span>
                  )}
                </div>
                <div className="overflow-hidden rounded-[4px] bg-[#0f0f10]">
                  <iframe
                    src={`${item.deckPdfPath}#view=FitH&navpanes=0`}
                    title={`${item.title} presentation deck`}
                    className="h-[460px] w-full border-0 sm:h-[560px]"
                  />
                </div>
              </div>
            )}

            {item.episodes && item.episodes.length > 0 && (
              <div>
                <h2 className="mb-3 text-[20px] font-semibold text-white">
                  Episodes
                </h2>
                <div className="divide-y divide-white/10">
                  {item.episodes.map((ep) => (
                    <div
                      key={ep.number}
                      className="flex items-start justify-between gap-4 py-4"
                    >
                      <div className="flex items-start gap-4">
                        <span className="w-6 shrink-0 text-[18px] font-medium text-[#808080] tabular-nums">
                          {Number(ep.number)}
                        </span>
                        <div>
                          <p className="text-[15px] font-semibold text-white">
                            {ep.title}
                          </p>
                          <p className="mt-1 text-[14px] leading-[1.45] text-[#b3b3b3]">
                            {ep.summary}
                          </p>
                        </div>
                      </div>
                      <span className="hidden shrink-0 text-[13px] text-[#808080] sm:inline">
                        {ep.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <a
                href={`mailto:${OWNER.email}?subject=${encodeURIComponent(`Regarding ${item.title}`)}`}
                className="nf-press inline-flex h-11 items-center justify-center rounded-[4px] bg-[#E50914] px-6 text-[14px] font-bold text-white hover:bg-[#c11119]"
              >
                Email Yash about this
              </a>
              <Link
                href={`/title/${nextItem.slug}`}
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#e5e5e5] hover:text-white"
              >
                Next: {nextItem.title}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
