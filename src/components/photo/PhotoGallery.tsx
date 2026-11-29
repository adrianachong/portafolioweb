"use client";

import { motion } from "motion/react";
import { useCallback, useState } from "react";
import { photos } from "@/data/photography";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Lightbox } from "./Lightbox";

export function PhotoGallery() {
  const { t, l } = useI18n();
  const [active, setActive] = useState<number | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      <PageHeader eyebrow={t.photography.eyebrow} title={t.photography.title} intro={t.photography.intro} />

      <section className="mx-auto max-w-7xl px-5 pb-32 sm:px-8">
        <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
          {photos.map((photo, i) => (
            <Reveal as="li" key={photo.id} delay={(i % 3) * 0.08} className="mb-4 break-inside-avoid lg:mb-6">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${t.photography.open}: ${l(photo.title)}`}
                className="group block w-full text-left"
              >
                <motion.div layoutId={`photo-${photo.id}`} className="overflow-hidden">
                  <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                    <MediaPlaceholder label={t.media.photo} ratio={photo.media.ratio} />
                  </div>
                </motion.div>
                <div className="mt-3 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-display text-lg text-fg transition-colors group-hover:text-gold">
                    {l(photo.title)}
                  </span>
                  <span className="text-xs text-muted">
                    {l(photo.series)} · {photo.year}
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </ul>
      </section>

      <Lightbox photos={photos} index={active} onClose={close} onNavigate={setActive} />
    </>
  );
}
