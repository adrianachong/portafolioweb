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

// Datos de su portafolio anterior (Google Sites: cámara, rol, dirección y reparto) y de su CV 2025
// (references/Adriana Chong Cinematographer 2025.pdf: año y notas de Parapsycho, Tamagotchi y TMGQ).
// Sin lente publicada: la fila se oculta. Parapsycho, Dior y Retrato de un Perro no indican cámara; se les
// asignó RED Komodo, la que más usa (4 de los 6 cortos documentados).
// TODO(Adriana): confirmar la cámara de Parapsycho, Dior y Retrato de un Perro, y el año de The Timekeeper,
// Crush Confessions y Dior (2025 = fecha de los stills).
const RED_KOMODO = "RED Komodo";

function digital(
  id: string,
  slug: string,
  title: string,
  size: [number, number],
  year: number,
  camera: string,
  director: string,
  description: CinemaProject["description"],
): CinemaProject {
  const [cover, ...rest] = stills(slug, title, size);
  return { id, slug, format: "digital", title, camera, year, role: DP, director, description, cover, stills: rest };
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
    camera: RED_KOMODO,
    year: 2026,
    // Según la entrevista de VoyageATL, lo dirigió y lo fotografió ella.
    role: { es: "Dirección, fotografía y edición", en: "Director, Cinematographer & Editor" },
    director: "Adriana Chong",
    description: {
      es: "Una joven artista depende de su computadora como referencia para completar su dibujo. Cuando la batería se agota, tiene que seguir sólo con su imaginación… y descubre que su creatividad puede llevarla más lejos de lo que creía.",
      en: "A young artist relies on her computer as a reference to finish her drawing. When the battery dies, she has to carry on with only her imagination… and discovers her creativity can take her further than she thought.",
    },
    cover: youtubeCover("vL-zcP5c_eI", { es: "Retrato de un Perro — portada", en: "Retrato de un Perro — cover" }),
    stills: [],
    videoUrl: youtubeUrl("vL-zcP5c_eI"),
  },
  digital("cin-01", "tmgq", "The Morning Glory Queen", LETTERBOX, 2024, RED_KOMODO, "Logan Gould", {
    es: "Cortometraje con Joy Alexandra como la Morning Glory Queen y Sierra Walker como Poppy. Rodado con luz natural; el blocking crea distintas composiciones dentro de un mismo plano y el diseño de planos da la sensación de varias locaciones.",
    en: "Short film starring Joy Alexandra as the Morning Glory Queen and Sierra Walker as Poppy. Shot with natural light; blocking creates different compositions within the same shot, and the shot design suggests several locations.",
  }),
  digital("cin-02", "the-timekeeper", "The Timekeeper", LETTERBOX, 2025, RED_KOMODO, "Isa Kallstrand", {
    es: "Cortometraje de ficción de tonos cálidos con Hayden Weiss como el Guardián del Tiempo, Isa Arredondo como Mary Lou y Gabriel Walker como la Muerte.",
    en: "Warm-toned fiction short with Hayden Weiss as The Timekeeper, Isa Arredondo as Mary Lou and Gabriel Walker as Death.",
  }),
  digital("cin-03", "parapsycho", "Parapsycho", FULL_HD, 2024, RED_KOMODO, "Liam McMullen", {
    es: "Cortometraje con Jak Ketron (Cody), Austyn Finley (Reese) y Noah Estes como la Entidad. Escenas de día, de noche y en exteriores, con cámara en mano para transmitir la inestabilidad mental del personaje.",
    en: "Short film with Jak Ketron (Cody), Austyn Finley (Reese) and Noah Estes as the Entity. Day, night and outdoor scenes, with handheld camera work to convey the instability of the character’s mind.",
  }),
  digital("cin-04", "crush-confessions", "Crush Confessions", LETTERBOX, 2025, RED_KOMODO, "Lucca Vieira", {
    es: "Cortometraje íntimo en interiores con Kiahna Melella (Jenna) y Meredith Iodice (la experta en amor). El color final es de Estelle Brulé; estos fotogramas los etalonó Adriana.",
    en: "Intimate interior short with Kiahna Melella (Jenna) and Meredith Iodice (Love Expert). Final grade by Estelle Brulé; these stills were graded by Adriana.",
  }),
  digital("cin-05", "dior", "Dior Ad", LETTERBOX, 2025, RED_KOMODO, "Sanjana Koneru", {
    es: "Comercial de un cuaderno Dior para una clase de gestión de marcas de lujo: piano, banca y estética editorial.",
    en: "Dior notebook commercial for a luxury brand management class: piano, bench and an editorial look.",
  }),
  digital("cin-06", "tamagotchi", "Tamagotchi Ad", FULL_HD, 2024, RED_KOMODO, "Logan Gould", {
    es: "Comercial de mesa para una clase de producción comercial. Una transición de luz de noche a día marca el paso del tiempo, y los detalles del juguete y la decoración se capturaron sin lentes especializados.",
    en: "Tabletop commercial for a commercial production class. A night-to-day lighting transition marks the passage of time, and the tiny details of the toy and set were captured without specialized lenses.",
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
