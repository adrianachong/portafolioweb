"use client";

import { getCinemaProjects } from "@/data/cinematography";
import type { CinemaFormat, CinemaProject } from "@/data/types";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { TechSheet } from "./TechSheet";

function Featured({ project }: { project: CinemaProject }) {
  const { t } = useI18n();
  return (
    <article className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-8">
        <MediaPlaceholder label={t.media.reel} ratio={project.cover.ratio} kind="video" />
        <div className="mt-3 grid grid-cols-2 gap-3">
          {project.stills.map((s, i) => (
            <MediaPlaceholder key={i} label={t.media.still} ratio={s.ratio} />
          ))}
        </div>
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
      <MediaPlaceholder label={t.media.reel} ratio={project.cover.ratio} kind="video" />
      <TechSheet project={project} />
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
        {featured && <Featured project={featured} />}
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
