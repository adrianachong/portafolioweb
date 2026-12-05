"use client";

import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Photo } from "@/data/types";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { useI18n } from "@/lib/i18n/I18nProvider";

type Props = {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ photos, index, onClose, onNavigate }: Props) {
  const { t, l } = useI18n();
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const photo = open ? photos[index] : null;

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => {
      lenis?.start();
      previouslyFocused?.focus();
    };
  }, [open, lenis]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNavigate((index + 1) % photos.length);
      if (e.key === "ArrowLeft") onNavigate((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, photos.length, onClose, onNavigate]);

  const navButton =
    "flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/40 text-fg backdrop-blur transition-colors hover:border-gold hover:text-gold";

  return (
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={l(photo.title)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-xl sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.photography.lightbox.close}
            className={`${navButton} absolute right-4 top-4 sm:right-8 sm:top-8`}
          >
            <X className="h-5 w-5" />
          </button>

          <motion.figure
            layoutId={`photo-${photo.id}`}
            className="relative flex max-h-full w-full max-w-5xl flex-col items-center"
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-full"
              style={{
                maxWidth: `calc((100svh - 12rem) * ${aspect(photo.media)})`,
              }}
            >
              <MediaFrame
                media={photo.media}
                label={t.media.photo}
                fit="natural"
                sizes="(min-width: 1024px) 1024px, 100vw"
                viewfinder={false}
              />
            </div>
            <figcaption className="mt-5 flex w-full max-w-3xl items-baseline justify-between gap-4 text-sm">
              <span>
                <span className="font-display text-xl text-fg">{l(photo.series)}</span>
                {photo.year && <span className="ml-3 text-muted">{photo.year}</span>}
              </span>
              <span className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")} {t.photography.lightbox.of}{" "}
                {String(photos.length).padStart(2, "0")}
              </span>
            </figcaption>
          </motion.figure>

          <div className="pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-8">
            <button
              type="button"
              aria-label={t.photography.lightbox.prev}
              className={`${navButton} pointer-events-auto`}
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((index - 1 + photos.length) % photos.length);
              }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label={t.photography.lightbox.next}
              className={`${navButton} pointer-events-auto`}
              onClick={(e) => {
                e.stopPropagation();
                onNavigate((index + 1) % photos.length);
              }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Proporción ancho/alto: la real del archivo o, si no existe, la del marco. */
function aspect(media: Photo["media"]) {
  if (media.width && media.height) return media.width / media.height;
  const [w, h] = media.ratio.split(":").map(Number);
  return w / h;
}
