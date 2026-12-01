"use client";

import { recognitions } from "@/data/about";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function RecognitionTimeline() {
  const { t, l } = useI18n();

  return (
    <section id="reconocimientos" className="scroll-mt-24 border-t border-white/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow={t.about.recognitions.eyebrow}
          title={t.about.recognitions.title}
          intro={t.about.recognitions.intro}
        />

        <ol className="relative border-l border-white/10 md:border-l-0">
          {recognitions.map((r, i) => (
            <Reveal
              as="li"
              key={r.id}
              delay={i * 0.06}
              className="group relative grid gap-2 border-b border-white/10 py-8 pl-6 md:grid-cols-12 md:items-baseline md:gap-8 md:pl-0"
            >
              <span
                aria-hidden
                className="absolute -left-[4.5px] top-10 h-2 w-2 rounded-full bg-gold md:hidden"
              />
              <span className="font-display text-4xl text-gold md:col-span-2 md:text-5xl">{r.year}</span>
              <div className="md:col-span-6">
                <h3 className="font-display text-2xl tracking-tight text-fg transition-colors group-hover:text-gold md:text-3xl">
                  {l(r.title)}
                </h3>
                <p className="mt-1 text-sm text-muted">
                  {r.event}
                  {r.project && <> — <em className="text-fg/80">{r.project}</em></>}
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
                    <MediaFrame media={{ ...r.media, ratio: "4:3" }} label="" sizes="112px" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
