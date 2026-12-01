// Modelos de contenido. Están pensados para mapear 1:1 a tablas de Supabase
// en la Fase 2 (panel de administración), así los componentes no cambian.
import type { Localized } from "@/lib/i18n/types";

export type { Localized };

export type AspectRatio = "16:9" | "4:3" | "4:5" | "3:4" | "1:1" | "2.39:1" | "9:16";

/** Referencia a un medio. Sin `src` se renderiza un MediaPlaceholder. */
export type Media = {
  /** Ruta pública (p. ej. `/media/photo/tybee/01.jpg`). */
  src?: string;
  /** Tamaño real del archivo; necesario para mostrarlo con su proporción natural. */
  width?: number;
  height?: number;
  alt: Localized;
  /** Marco usado por los placeholders y los recuadros fijos (la imagen se recorta con `object-cover`). */
  ratio: AspectRatio;
  kind: "photo" | "video";
};

export type CinemaFormat = "digital" | "analog";

/** Reel que abre cada sección de /cinematografia. */
export type CinemaReel = {
  title: string;
  year: number;
  /** Duración en segundos. */
  duration: number;
  videoUrl: string;
  cover: Media;
};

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
  /** Enlace de YouTube/Vimeo. Sin él se muestra sólo la portada. */
  videoUrl?: string;
};

/** Grupos que aparecen como filtros en /fotografia. */
export type PhotoGroup =
  | "savannah"
  | "mexico"
  | "road-trip"
  | "analog"
  | "long-exposure"
  | "macro"
  | "street"
  | "product";

export type PhotoSeries = {
  id: string;
  name: Localized;
  group: PhotoGroup;
  /** Publicación asociada a la serie (p. ej. el zine de Ghosts of Savannah). */
  zine?: { pdf: string; videoUrl?: string };
};

export type Photo = {
  id: string;
  title: Localized;
  series: Localized;
  seriesId: string;
  group: PhotoGroup;
  year?: number;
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
  /** Enlace de YouTube/Vimeo. Sin él se muestra sólo la portada. */
  videoUrl?: string;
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
  /** Imagen del certificado o diploma. */
  media?: Media;
};

/** Producto digital a la venta en la tienda de Kit de Adriana. */
export type DigitalProduct = {
  id: string;
  title: string;
  /** Página de compra (Kit). */
  url: string;
  /** Precio en centavos, como lo guarda Kit. */
  price: { amount: number; currency: string };
  /** Programa con el que se usa (p. ej. "DaVinci Resolve"). */
  software: string;
  description: Localized;
  includes: Localized[];
  media: Media;
};

export type SocialNetwork = "instagram" | "tiktok" | "youtube" | "linkedin" | "linktree";

export type SocialLink = {
  network: SocialNetwork;
  label: string;
  handle: string;
  href: string;
};
