// Modelos de contenido. Están pensados para mapear 1:1 a tablas de Supabase
// en la Fase 2 (panel de administración), así los componentes no cambian.
import type { Localized } from "@/lib/i18n/types";

export type { Localized };

export type AspectRatio = "16:9" | "4:5" | "3:4" | "1:1" | "2.39:1" | "9:16";

/** Referencia a un medio. Sin `src` se renderiza un MediaPlaceholder. */
export type Media = {
  src?: string;
  alt: Localized;
  ratio: AspectRatio;
  kind: "photo" | "video";
};

export type CinemaFormat = "digital" | "analog";

export type CinemaProject = {
  id: string;
  slug: string;
  format: CinemaFormat;
  title: string;
  camera: string;
  lens: string;
  year: number;
  role: Localized;
  description: Localized;
  cover: Media;
  stills: Media[];
};

export type Photo = {
  id: string;
  title: Localized;
  series: Localized;
  year: number;
  media: Media;
};

export type EditProject = {
  id: string;
  title: string;
  client: string;
  year: number;
  /** Duración en segundos. */
  duration: number;
  category: Localized;
  description: Localized;
  media: Media;
};

export type Biography = {
  portrait: Media;
  paragraphs: Localized[];
  facts: {
    base: Localized;
    disciplines: Localized;
    languages: Localized;
  };
};

export type Recognition = {
  id: string;
  year: number;
  title: Localized;
  event: string;
  category: Localized;
  project?: string;
};

export type SocialNetwork = "instagram" | "tiktok" | "youtube" | "linkedin" | "linktree";

export type SocialLink = {
  network: SocialNetwork;
  label: string;
  handle: string;
  href: string;
};
