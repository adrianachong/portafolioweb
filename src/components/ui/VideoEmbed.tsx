"use client";

import { Play } from "lucide-react";
import { useState, type ReactNode } from "react";
import type { Media } from "@/data/types";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { cn } from "@/lib/utils";
import { MediaFrame } from "./MediaFrame";
import { RATIOS } from "./MediaPlaceholder";

/** Convierte un enlace de YouTube o Vimeo en su URL de reproductor embebido. */
export function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "youtu.be") return `https://www.youtube-nocookie.com/embed/${u.pathname.slice(1)}?autoplay=1&rel=0`;
    if (host.endsWith("youtube.com")) {
      const id = u.searchParams.get("v") ?? u.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null;
    }
    if (host.endsWith("vimeo.com")) {
      const id = u.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}?autoplay=1&dnt=1` : null;
    }
  } catch {}
  return null;
}

type Props = {
  cover: Media;
  /** Enlace de YouTube/Vimeo; sin él sólo se muestra la portada. */
  url?: string;
  title: string;
  label: string;
  sizes: string;
  eager?: boolean;
  className?: string;
  /** Etiquetas sobre la portada; se ocultan al reproducir para no tapar el reproductor. */
  overlay?: ReactNode;
};

/** Portada con botón de play; el iframe sólo se monta al hacer clic (no carga terceros antes). */
export function VideoEmbed({ cover, url, title, label, sizes, eager, className, overlay }: Props) {
  const { t } = useI18n();
  const [playing, setPlaying] = useState(false);
  const embed = url ? toEmbedUrl(url) : null;

  if (playing && embed) {
    return (
      <div style={{ aspectRatio: RATIOS[cover.ratio] }} className={cn("relative w-full bg-black", className)}>
        <iframe
          src={embed}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
    );
  }

  const frame = <MediaFrame media={cover} label={label} sizes={sizes} eager={eager} className={className} />;
  if (!embed) {
    return overlay ? (
      <div className="relative">
        {frame}
        {overlay}
      </div>
    ) : (
      frame
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`${t.editing.play}: ${title}`}
      className="group/video relative block w-full"
    >
      {frame}
      {overlay}
      <span
        aria-hidden
        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/40 text-fg backdrop-blur transition-colors duration-300 group-hover/video:border-gold group-hover/video:text-gold"
      >
        <Play className="ml-0.5 h-5 w-5" />
      </span>
    </button>
  );
}
