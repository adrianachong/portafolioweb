"use client";

import { Play } from "lucide-react";
import { editProjects, formatDuration } from "@/data/editing";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function ReelGrid() {
  const { t, l } = useI18n();

  return (
    <>
      <PageHeader eyebrow={t.editing.eyebrow} title={t.editing.title} intro={t.editing.intro} />

      <section className="mx-auto max-w-7xl px-5 pb-32 sm:px-8">
        <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {editProjects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.1}>
              {/* TODO: abrir reproductor (YouTube/Vimeo/Mux) cuando existan los videos reales. */}
              <article className="group">
                <div className="relative overflow-hidden">
                  <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <MediaPlaceholder label={t.media.reel} ratio={p.media.ratio} kind="video" />
                  </div>
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 scale-90 items-center justify-center rounded-full border border-white/20 bg-black/40 text-fg opacity-0 backdrop-blur transition-all duration-500 group-hover:scale-100 group-hover:border-gold group-hover:text-gold group-hover:opacity-100"
                  >
                    <Play className="ml-0.5 h-5 w-5" />
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[11px] text-fg">
                    <span className="sr-only">{t.editing.duration}: </span>
                    {formatDuration(p.duration)}
                  </span>
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] text-muted backdrop-blur">
                    {l(p.category)}
                  </span>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-3xl tracking-tight transition-colors group-hover:text-gold">
                    {p.title}
                  </h2>
                  <span className="font-mono text-xs text-muted">{p.year}</span>
                </div>
                <p className="mt-1 text-[11px] uppercase tracking-[0.25em] text-muted">
                  {t.editing.client}: <span className="text-fg/80">{p.client}</span>
                </p>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">{l(p.description)}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
