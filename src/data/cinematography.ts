import type { CinemaFormat, CinemaProject, Media } from "./types";

const still = (n: number): Media => ({
  alt: { es: `Fotograma ${n}`, en: `Film still ${n}` },
  ratio: "16:9",
  kind: "photo",
});

export const cinemaProjects: CinemaProject[] = [
  {
    id: "cin-01",
    slug: "marea-baja",
    format: "digital",
    title: "Marea Baja",
    camera: "ARRI Alexa Mini LF",
    lens: "Cooke S4/i 32 mm",
    year: 2025,
    role: { es: "Dirección de fotografía", en: "Director of Photography" },
    description: {
      es: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cortometraje de ficción rodado con luz natural en la costa.",
      en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fiction short shot with natural light on the coast.",
    },
    cover: {
      alt: { es: "Marea Baja — reel", en: "Marea Baja — reel" },
      ratio: "2.39:1",
      kind: "video",
    },
    stills: [still(1), still(2)],
  },
  {
    id: "cin-02",
    slug: "neon-sur",
    format: "digital",
    title: "Neón Sur",
    camera: "Sony FX6",
    lens: "Sigma Cine 18–35 mm",
    year: 2024,
    role: { es: "Cinefotógrafa", en: "Cinematographer" },
    description: {
      es: "Sed do eiusmod tempor incididunt ut labore et dolore. Videoclip nocturno con iluminación práctica y neón.",
      en: "Sed do eiusmod tempor incididunt ut labore et dolore. Night music video lit with practicals and neon.",
    },
    cover: {
      alt: { es: "Neón Sur — reel", en: "Neón Sur — reel" },
      ratio: "16:9",
      kind: "video",
    },
    stills: [still(3)],
  },
  {
    id: "cin-03",
    slug: "casa-abierta",
    format: "digital",
    title: "Casa Abierta",
    camera: "Blackmagic URSA Mini Pro 12K",
    lens: "Zeiss Supreme Prime 50 mm",
    year: 2023,
    role: { es: "Operadora de cámara", en: "Camera Operator" },
    description: {
      es: "Ut enim ad minim veniam, quis nostrud exercitation. Spot comercial para marca de diseño interior.",
      en: "Ut enim ad minim veniam, quis nostrud exercitation. Commercial spot for an interior design brand.",
    },
    cover: {
      alt: { es: "Casa Abierta — reel", en: "Casa Abierta — reel" },
      ratio: "16:9",
      kind: "video",
    },
    stills: [still(4)],
  },
  {
    id: "cin-04",
    slug: "grano-fino",
    format: "analog",
    title: "Grano Fino",
    camera: "Arriflex 416 — 16 mm",
    lens: "Zeiss Ultra 16 12 mm",
    year: 2024,
    role: { es: "Dirección de fotografía", en: "Director of Photography" },
    description: {
      es: "Duis aute irure dolor in reprehenderit. Documental íntimo rodado en Kodak Vision3 500T.",
      en: "Duis aute irure dolor in reprehenderit. Intimate documentary shot on Kodak Vision3 500T.",
    },
    cover: {
      alt: { es: "Grano Fino — reel", en: "Grano Fino — reel" },
      ratio: "2.39:1",
      kind: "video",
    },
    stills: [still(5), still(6)],
  },
  {
    id: "cin-05",
    slug: "verano-super-8",
    format: "analog",
    title: "Verano Super 8",
    camera: "Canon 1014 XL-S — Super 8",
    lens: "Canon Macro Zoom 6.5–65 mm",
    year: 2022,
    role: { es: "Cámara y edición", en: "Camera & Editing" },
    description: {
      es: "Excepteur sint occaecat cupidatat non proident. Diario visual de viaje en Kodak Ektachrome 100D.",
      en: "Excepteur sint occaecat cupidatat non proident. Visual travel diary on Kodak Ektachrome 100D.",
    },
    cover: {
      alt: { es: "Verano Super 8 — reel", en: "Verano Super 8 — reel" },
      ratio: "16:9",
      kind: "video",
    },
    stills: [still(7)],
  },
  {
    id: "cin-06",
    slug: "luz-de-plata",
    format: "analog",
    title: "Luz de Plata",
    camera: "Arricam LT — 35 mm",
    lens: "Panavision Ultra Speed 40 mm",
    year: 2021,
    role: { es: "Asistente de cámara", en: "Camera Assistant" },
    description: {
      es: "Sunt in culpa qui officia deserunt mollit. Cortometraje en blanco y negro sobre Kodak Double-X.",
      en: "Sunt in culpa qui officia deserunt mollit. Black and white short on Kodak Double-X.",
    },
    cover: {
      alt: { es: "Luz de Plata — reel", en: "Luz de Plata — reel" },
      ratio: "16:9",
      kind: "video",
    },
    stills: [still(8)],
  },
];

export function getCinemaProjects(format: CinemaFormat) {
  return cinemaProjects.filter((p) => p.format === format);
}
