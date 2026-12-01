import type { CinemaFormat, CinemaProject, CinemaReel, Media } from "./types";
import { youtubeCover, youtubeUrl } from "./youtube";

/** Fotogramas reales en public/media/cinema/<slug>/{1,2,3}.jpg (1 = portada). */
const stills = (slug: string, title: string, size: [number, number]): Media[] =>
  [1, 2, 3].map((n) => ({
    src: `/media/cinema/${slug}/${n}.jpg`,
    width: size[0],
    height: size[1],
    alt: { es: `${title} — fotograma ${n}`, en: `${title} — film still ${n}` },
    ratio: "16:9",
    kind: "photo",
  }));

// TODO(Adriana): confirmar cámara, lente, año, rol, sinopsis y enlace de video de cada proyecto digital.
const PENDING = "—";

function digital(
  id: string,
  slug: string,
  title: string,
  size: [number, number],
  role: CinemaProject["role"],
  description: CinemaProject["description"],
): CinemaProject {
  const [cover, ...rest] = stills(slug, title, size);
  return { id, slug, format: "digital", title, camera: PENDING, lens: PENDING, year: 2025, role, description, cover, stills: rest };
}

const DP = { es: "Dirección de fotografía", en: "Director of Photography" };
const LETTERBOX: [number, number] = [1920, 1014];
const FULL_HD: [number, number] = [1920, 1080];

export const cinemaProjects: CinemaProject[] = [
  {
    id: "cin-retrato-de-un-perro",
    slug: "retrato-de-un-perro",
    format: "digital",
    title: "Retrato de un Perro",
    camera: PENDING,
    lens: PENDING,
    year: 2026,
    // TODO(Adriana): confirmar su rol en el corto.
    role: { es: "Dirección, fotografía y edición", en: "Director, Cinematographer & Editor" },
    description: {
      es: "Una joven artista depende de su computadora como referencia para completar su dibujo. Cuando la batería se agota, tiene que seguir sólo con su imaginación… y descubre que su creatividad puede llevarla más lejos de lo que creía.",
      en: "A young artist relies on her computer as a reference to finish her drawing. When the battery dies, she has to carry on with only her imagination… and discovers her creativity can take her further than she thought.",
    },
    cover: youtubeCover("vL-zcP5c_eI", { es: "Retrato de un Perro — portada", en: "Retrato de un Perro — cover" }),
    stills: [],
    videoUrl: youtubeUrl("vL-zcP5c_eI"),
  },
  digital("cin-01", "tmgq", "TMGQ", LETTERBOX, DP, {
    es: "Cortometraje de ficción rodado en exteriores, entre bosque y luz natural.",
    en: "Fiction short shot on location, between forest and natural light.",
  }),
  digital("cin-02", "the-timekeeper", "The Timekeeper", LETTERBOX, DP, {
    es: "Cortometraje de ficción de tonos cálidos sobre el tiempo y la escritura. Dirigido por Isa Kallstrand.",
    en: "Warm-toned fiction short about time and writing. Directed by Isa Kallstrand.",
  }),
  digital("cin-03", "parapsycho", "Parapsycho", FULL_HD, DP, {
    es: "Cortometraje de ficción con caracterización y exteriores de día.",
    en: "Fiction short with character make-up and daytime exteriors.",
  }),
  digital("cin-04", "crush-confessions", "Crush Confessions", LETTERBOX, DP, {
    es: "Cortometraje de ficción íntimo, rodado en interiores.",
    en: "Intimate fiction short shot in interiors.",
  }),
  digital("cin-05", "dior", "Dior", LETTERBOX, { es: "Cinefotógrafa", en: "Cinematographer" }, {
    es: "Pieza comercial de producto con estética editorial.",
    en: "Product commercial with an editorial look.",
  }),
  digital("cin-06", "tamagotchi", "Tamagotchi", FULL_HD, { es: "Cinefotógrafa", en: "Cinematographer" }, {
    es: "Pieza comercial de producto: color pastel y detalle en macro.",
    en: "Product commercial: pastel color and macro detail.",
  }),
];

/** Fondo del póster de /cinematografia: The Timekeeper (escritorio con pluma). */
export const cinemaHeroBackground: Media = {
  src: "/media/cinema/the-timekeeper/1.jpg",
  width: 1920,
  height: 1014,
  alt: { es: "The Timekeeper — fotograma", en: "The Timekeeper — film still" },
  ratio: "2.39:1",
  kind: "photo",
};

/** Reel al inicio de cada sección. */
export const cinemaReels: Record<CinemaFormat, CinemaReel> = {
  digital: {
    title: "Cinematographer Reel",
    year: 2024,
    duration: 67,
    videoUrl: youtubeUrl("DhYOIyEbv_k"),
    cover: youtubeCover("DhYOIyEbv_k", { es: "Reel de cinematografía 2024", en: "Cinematography reel 2024" }),
  },
  analog: {
    title: "Motion Picture Reel",
    year: 2025,
    duration: 182,
    videoUrl: youtubeUrl("M0mTR2BppU8"),
    cover: youtubeCover("M0mTR2BppU8", { es: "Reel en cine de 16 mm", en: "16mm motion picture reel" }),
  },
};

export function getCinemaProjects(format: CinemaFormat) {
  return cinemaProjects.filter((p) => p.format === format);
}
