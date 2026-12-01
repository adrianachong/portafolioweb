"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useSearchParams } from "next/navigation";
import { Suspense, useCallback, useMemo, useState } from "react";
import { getSeries, photoGroups, photos } from "@/data/photography";
import type { PhotoGroup } from "@/data/types";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { Lightbox } from "./Lightbox";

type Filter = PhotoGroup | "all";

const ZINE_SERIES = "ghosts-of-savannah";

function parseFilter(value: string | null): Filter {
  return photoGroups.find((g) => g === value) ?? "all";
}

/** El filtro vive en `?serie=` para poder enlazarlo; el HTML prerenderizado muestra "Todas". */
export function PhotoGallery() {
  return (
    <Suspense fallback={<GalleryView filter="all" />}>
      <GalleryFromUrl />
    </Suspense>
  );
}

function GalleryFromUrl() {
  const filter = parseFilter(useSearchParams().get("serie"));
  return <GalleryView filter={filter} />;
}

function GalleryView({ filter }: { filter: Filter }) {
  const { t, l } = useI18n();
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);
  const visible = useMemo(() => (filter === "all" ? photos : photos.filter((p) => p.group === filter)), [filter]);

  const select = (next: Filter) => {
    setActive(null);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("serie");
    else url.searchParams.set("serie", next);
    // Next sincroniza replaceState con useSearchParams sin recargar ni hacer scroll.
    window.history.replaceState(null, "", url);
  };

  const filters: Array<[Filter, string]> = [["all", t.photography.all], ...photoGroups.map((g): [Filter, string] => [g, t.photography.groups[g]])];

  return (
    <>
      <PageHeader eyebrow={t.photography.eyebrow} title={t.photography.title} intro={t.photography.intro} />

      <section className="mx-auto max-w-7xl px-5 pb-32 sm:px-8">
        <nav aria-label={t.photography.filterLabel} className="-mx-5 mb-10 overflow-x-auto px-5 sm:mx-0 sm:px-0 md:mb-14">
          <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {filters.map(([value, label]) => {
              const selected = value === filter;
              return (
                <li key={value}>
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => select(value)}
                    className={cn(
                      "relative isolate rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.3em] transition-colors duration-300",
                      selected
                        ? "border-gold text-ink"
                        : "border-white/15 text-muted hover:border-gold/60 hover:text-fg",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId="photo-filter"
                        aria-hidden
                        className="absolute inset-0 -z-10 rounded-full bg-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* `key` remonta la lista al cambiar de filtro para repetir la entrada escalonada. */}
        <ul key={filter} className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
          {visible.map((photo, i) => (
            <Reveal as="li" key={photo.id} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid lg:mb-6">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${t.photography.open}: ${l(photo.title)}`}
                className="group block w-full text-left"
              >
                <motion.div layoutId={`photo-${photo.id}`} className="overflow-hidden">
                  <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <MediaFrame
                      media={photo.media}
                      label={t.media.photo}
                      fit="natural"
                      eager={i < 3}
                      sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                </motion.div>
                <div className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-display text-lg text-fg transition-colors group-hover:text-gold">
                    {l(photo.series)}
                  </span>
                  {/* Número dentro de la serie (el id termina en "-NN"). */}
                  <span className="font-mono text-xs text-muted">
                    {photo.year && <>{photo.year} · </>}
                    {photo.id.slice(-2)}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </ul>

        {(filter === "all" || filter === "savannah") && <ZineFeature />}
      </section>

      <Lightbox photos={visible} index={active} onClose={close} onNavigate={setActive} />
    </>
  );
}

function ZineFeature() {
  const { t, l } = useI18n();
  const series = getSeries(ZINE_SERIES);
  const cover = photos.find((p) => p.seriesId === ZINE_SERIES);
  if (!series?.zine || !cover) return null;

  return (
    <Reveal className="mt-20 grid items-center gap-8 border-t border-white/10 pt-16 md:grid-cols-12 md:gap-12">
      <div className="md:col-span-7">
        <VideoEmbed
          cover={{ ...cover.media, ratio: "16:9", kind: "video" }}
          url={series.zine.videoUrl}
          title={l(series.name)}
          label={t.media.video}
          sizes="(min-width: 768px) 58vw, 100vw"
        />
      </div>
      <div className="md:col-span-5">
        <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-gold">{t.photography.zine.eyebrow}</p>
        <h2 className="mt-3 font-display text-4xl tracking-tight md:text-5xl">{l(series.name)}</h2>
        <a
          href={series.zine.pdf}
          target="_blank"
          rel="noopener"
          className="group mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3 text-[11px] font-medium uppercase tracking-[0.3em] text-fg transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          {t.photography.zine.pdf}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </a>
      </div>
    </Reveal>
  );
}
