"use client";

import { biography } from "@/data/about";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n/I18nProvider";

export function Biography() {
  const { t, l } = useI18n();
  const facts = [
    [t.about.facts.base, l(biography.facts.base)],
    [t.about.facts.disciplines, l(biography.facts.disciplines)],
    [t.about.facts.languages, l(biography.facts.languages)],
  ] as const;

  return (
    <section id="biografia" className="scroll-mt-24 pb-24 pt-36 md:pb-32 md:pt-44">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <MediaFrame
              media={biography.portrait}
              label={t.media.portrait}
              eager
              sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.35em] text-gold">
              {t.about.biography.eyebrow}
            </p>
            <h1 className="font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.85] tracking-tight">
              Adriana <em className="italic">Chong</em>
            </h1>
            <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-muted">{t.meta.role}</p>
          </Reveal>

          <div className="mt-12 space-y-6">
            {biography.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.05}>
                <p
                  className={
                    i === 0
                      ? "font-display text-2xl leading-snug text-fg/90 md:text-[1.7rem]"
                      : "max-w-xl text-[15px] leading-relaxed text-muted"
                  }
                >
                  {l(p)}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <dl className="mt-14 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">{label}</dt>
                  <dd className="mt-2 text-sm text-fg/90">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
