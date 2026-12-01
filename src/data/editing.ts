import type { EditProject, Localized } from "./types";
import { youtubeCover, youtubeUrl } from "./youtube";

const yt = (id: string, title: string): Pick<EditProject, "media" | "videoUrl"> => ({
  media: youtubeCover(id, { es: `${title} — portada`, en: `${title} — cover` }),
  videoUrl: youtubeUrl(id),
});

const MOTION: Localized = { es: "Motion graphics", en: "Motion graphics" };
const SELF = "Adriana Chong";

// Textos basados en las descripciones de YouTube de Adriana. Año = fecha de publicación,
// salvo Super Barbie (2023, el estreno de Barbie que anuncia).
export const editProjects: EditProject[] = [
  {
    id: "edit-chocolate-flat-lay",
    title: "The Making Of: Chocolate Flat-Lay",
    client: "Digital Communications",
    year: 2022,
    duration: 205,
    category: { es: "Motion graphics · Universidad", en: "Motion graphics · College" },
    description: {
      es: "El proceso detrás de mi proyecto de teoría del color sobre variedad y unidad. Fue la primera vez que los motion graphics fueron una parte central de un video.",
      en: "The process behind my color theory project on variety and unity. It was the first time motion graphics were a central part of one of my videos.",
    },
    ...yt("PnmDEXgBABU", "The Making Of: Chocolate Flat-Lay"),
  },
  {
    id: "edit-chroma-bic",
    title: "Chroma BIC",
    client: "BIC",
    year: 2025,
    duration: 41,
    category: { es: "Composición · Chroma key", en: "Compositing · Chroma key" },
    description: {
      es: "Las pantallas detrás de los útiles escolares eran pantallas verdes, reemplazadas con material de archivo de ambientes escolares.",
      en: "The TVs behind the school supplies were green screens, replaced with stock footage of school environments.",
    },
    ...yt("D8ZJMC2a9C4", "Chroma BIC"),
  },
  {
    id: "edit-tv-azteca-andrea",
    title: "Spot Andrea",
    client: "TV Azteca Guadalajara",
    year: 2023,
    duration: 10,
    category: { es: "Spot de TV · Supers", en: "TV spot · Supers" },
    description: {
      es: "Realizado durante mis prácticas en TV Azteca Guadalajara, donde aprendí After Effects a fondo y a producir spots y supers para televisión.",
      en: "Made during my internship at TV Azteca Guadalajara, where I learned After Effects in depth and how to produce TV spots and supers.",
    },
    ...yt("PrxU1Vt9FXw", "Spot Andrea"),
  },
  {
    id: "edit-super-barbie",
    title: "Super Barbie",
    client: SELF,
    year: 2023,
    duration: 10,
    category: { es: "Super para TV", en: "TV overlay" },
    description: {
      es: "Super de prueba para televisión con el estreno de Barbie. Los destellos se hicieron con un plugin generador de partículas.",
      en: "Mock TV overlay for the Barbie release. The sparkles were made with a particle generator plugin.",
    },
    ...yt("ktcwgLsnYmI", "Super Barbie"),
  },
  {
    id: "edit-spot-bic",
    title: "Spot de práctica BIC",
    client: "BIC",
    year: 2023,
    duration: 12,
    category: MOTION,
    description: {
      es: "Práctica de la función de cámaras en After Effects. Los recursos vienen del sitio de BIC o los creé yo.",
      en: "Practice with the camera function in After Effects. Assets come from the BIC website or were made by me.",
    },
    ...yt("7uUYWFp39Vc", "Spot de práctica BIC"),
  },
  {
    id: "edit-log-vs-raw",
    title: "LOG vs RAW",
    client: SELF,
    year: 2025,
    duration: 74,
    category: { es: "YouTube · Educativo", en: "YouTube · Educational" },
    description: {
      es: "Explico las diferencias entre grabar en LOG y en RAW.",
      en: "I explain the differences between shooting LOG and RAW.",
    },
    ...yt("pT8c9ngH-AA", "LOG vs RAW"),
  },
  {
    id: "edit-modos-de-enfoque",
    title: "Modos de enfoque en cámaras Canon",
    client: SELF,
    year: 2025,
    duration: 131,
    category: { es: "YouTube · Educativo", en: "YouTube · Educational" },
    description: {
      es: "Guía de los modos de enfoque automático de Canon (One Shot, AI Focus, AI Servo) y cuándo usar cada uno.",
      en: "A guide to Canon's autofocus modes (One Shot, AI Focus, AI Servo) and when to use each one.",
    },
    ...yt("G427izGRcA8", "Modos de enfoque en cámaras Canon"),
  },
  {
    id: "edit-zine-savannah",
    title: "Ghosts of Savannah",
    client: "Adriana Chong",
    year: 2025, // TODO(Adriana): confirmar año y duración del video del zine.
    duration: 0, // 0 = sin dato, no se muestra
    category: { es: "Zine", en: "Zine" },
    description: {
      es: "Video del zine fotográfico Ghosts of Savannah: larga exposición y figuras en movimiento por las calles de Savannah.",
      en: "Video for the Ghosts of Savannah photo zine: long exposures and moving figures on the streets of Savannah.",
    },
    media: {
      src: "/media/photo/ghosts-of-savannah/02.jpg",
      width: 2048,
      height: 1538,
      alt: { es: "Ghosts of Savannah — portada", en: "Ghosts of Savannah — cover" },
      ratio: "16:9",
      kind: "video",
    },
    // TODO(Adriana): subir Zine-AdrianaChongGarcia.mp4 a YouTube/Vimeo y añadir `videoUrl`.
  },
];

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
