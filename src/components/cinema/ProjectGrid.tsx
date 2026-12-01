"use client";

import { cinemaReels, getCinemaProjects } from "@/data/cinematography";
import { formatDuration } from "@/data/editing";
import type { CinemaFormat, CinemaProject, CinemaReel } from "@/data/types";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { SectionHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { TechSheet } from "./TechSheet";

function Featured({ project }: { project: CinemaProject }) {
  const { t } = useI18n();
  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-8">
        <VideoEmbed
          cover={project.cover}
          url={project.videoUrl}
          title={project.title}
          label={t.media.reel}
          sizes="(min-width: 1280px) 830px, (min-width: 1024px) 66vw, 100vw"
        />
        {project.stills.length > 0 && (
          <div className="mt-3 grid grid-cols-2 gap-3">
            {project.stills.map((s, i) => (
              <MediaFrame key={i} media={s} label={t.media.still} sizes="(min-width: 1280px) 410px, (min-width: 1024px) 33vw, 50vw" />
            ))}
          </div>
        )}
      </Reveal>
      <Reveal delay={0.1} className="lg:col-span-4 lg:pt-4">
        <TechSheet project={project} />
      </Reveal>
    </article>
  );
}

function Card({ project, delay }: { project: CinemaProject; delay: number }) {
  const { t } = useI18n();
  return (
    <Reveal as="article" delay={delay} className="flex flex-col gap-6">
      <VideoEmbed
        cover={project.cover}
        url={project.videoUrl}
        title={project.title}
        label={t.media.reel}
        sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
      />
      <TechSheet project={project} />
    </Reveal>
  );
}

function Reel({ reel }: { reel: CinemaReel }) {
  const { t } = useI18n();
  return (
    <Reveal>
      <figure>
        <VideoEmbed
          cover={reel.cover}
          url={reel.videoUrl}
          title={reel.title}
          label={t.media.reel}
          sizes="(min-width: 1280px) 1216px, 100vw"
        />
        <figcaption className="mt-4 flex items-baseline justify-between gap-4 text-[11px] uppercase tracking-[0.3em]">
          <span className="text-gold">
            {t.cinema.reel} — <span className="text-fg/90">{reel.title}</span>
          </span>
          <span className="font-mono tracking-normal text-muted">
            {reel.year} · {formatDuration(reel.duration)}
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}

export function ProjectGrid({ format, id }: { format: CinemaFormat; id: string }) {
  const { t } = useI18n();
  const [featured, ...rest] = getCinemaProjects(format);
  const copy = t.cinema.sections[format];

  return (
    <section id={id} className="scroll-mt-24 border-t border-white/10 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
        <Reel reel={cinemaReels[format]} />
        {featured && (
          <div className="mt-24">
            <Featured project={featured} />
          </div>
        )}
        {rest.length > 0 && (
          <div className="mt-20 grid gap-16 md:grid-cols-2 md:gap-10">
            {rest.map((p, i) => (
              <Card key={p.id} project={p} delay={i * 0.1} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
