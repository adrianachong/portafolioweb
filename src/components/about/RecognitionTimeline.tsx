"use client";

import { ArrowUpRight } from "lucide-react";
import { recognitions } from "@/data/about";
import type { Recognition, RecognitionGroup } from "@/data/types";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n/I18nProvider";

const GROUPS: RecognitionGroup[] = ["photography", "press", "certification"];

function RecognitionItem({ recognition: r, index }: { recognition: Recognition; index: number }) {
  const { l } = useI18n();

  return (
    <Reveal
      as="li"
      delay={index * 0.06}
      className="group relative grid gap-2 border-b border-white/10 py-8 pl-6 md:grid-cols-12 md:items-baseline md:gap-8 md:pl-0"
    >
      <span aria-hidden className="absolute -left-[4.5px] top-10 h-2 w-2 rounded-full bg-gold md:hidden" />
      <span className="font-display text-4xl text-gold md:col-span-2 md:text-5xl">{r.year}</span>
      <div className="md:col-span-6">
        <h4 className="font-display text-2xl tracking-tight text-fg transition-colors group-hover:text-gold md:text-3xl">
          {r.href ? (
            <a href={r.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-baseline gap-2">
              {l(r.title)}
              <ArrowUpRight aria-hidden className="h-4 w-4 shrink-0 self-center text-muted transition-colors group-hover:text-gold" />
            </a>
          ) : (
            l(r.title)
          )}
        </h4>
        <p className="mt-1 text-sm text-muted">
          {r.event}
          {r.project && <> — <em className="text-fg/80">{r.project}</em></>}
          {r.date && <> · {l(r.date)}</>}
        </p>
      </div>
      <div className="flex items-center gap-6 md:col-span-4 md:justify-end">
        <span className="text-[11px] uppercase tracking-[0.3em] text-muted">{l(r.category)}</span>
        {r.media?.src && (
          <a
            href={r.media.src}
            target="_blank"
            rel="noopener"
            aria-label={l(r.media.alt)}
            className="block w-24 shrink-0 overflow-hidden rounded-sm border border-white/10 opacity-70 transition-[opacity,border-color] duration-300 hover:border-gold hover:opacity-100 sm:w-28"
          >
            <MediaFrame media={{ ...r.media, ratio: "4:3" }} label="" sizes="112px" viewfinder={false} />
          </a>
        )}
      </div>
    </Reveal>
  );
}

export function RecognitionTimeline() {
  const { t } = useI18n();

  return (
    <section id="reconocimientos" className="film-edge scroll-mt-24 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={t.about.recognitions.eyebrow}
          title={t.about.recognitions.title}
          intro={t.about.recognitions.intro}
        />

        <div className="space-y-16">
          {GROUPS.map((group) => {
            const items = recognitions.filter((r) => r.group === group);
            if (items.length === 0) return null;
            return (
              <div key={group}>
                <h3 className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">
                  {t.about.recognitions.groups[group]}
                  <span className="text-muted">{String(items.length).padStart(2, "0")}</span>
                  <span aria-hidden className="h-px flex-1 bg-white/10" />
                </h3>
                <ol className="relative border-l border-white/10 md:border-l-0">
                  {items.map((r, i) => (
                    <RecognitionItem key={r.id} recognition={r} index={i} />
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
