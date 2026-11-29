import type { EditProject } from "./types";

export const editProjects: EditProject[] = [
  {
    id: "edit-01",
    title: "Reel 2025",
    client: "Adriana Chong",
    year: 2025,
    duration: 94,
    category: { es: "Reel personal", en: "Showreel" },
    description: {
      es: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Selección de los mejores planos del año.",
      en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. A selection of the year's best shots.",
    },
    media: { alt: { es: "Reel 2025", en: "Reel 2025" }, ratio: "16:9", kind: "video" },
  },
  {
    id: "edit-02",
    title: "Ecos",
    client: "Lorem Records",
    year: 2025,
    duration: 214,
    category: { es: "Videoclip", en: "Music video" },
    description: {
      es: "Sed do eiusmod tempor incididunt ut labore. Montaje rítmico y corrección de color.",
      en: "Sed do eiusmod tempor incididunt ut labore. Rhythmic cut and color grading.",
    },
    media: { alt: { es: "Ecos", en: "Ecos" }, ratio: "16:9", kind: "video" },
  },
  {
    id: "edit-03",
    title: "Hecho a mano",
    client: "Ipsum Studio",
    year: 2024,
    duration: 62,
    category: { es: "Comercial", en: "Commercial" },
    description: {
      es: "Ut enim ad minim veniam, quis nostrud. Spot de marca con enfoque artesanal.",
      en: "Ut enim ad minim veniam, quis nostrud. Brand spot with a handcrafted approach.",
    },
    media: { alt: { es: "Hecho a mano", en: "Hecho a mano" }, ratio: "16:9", kind: "video" },
  },
  {
    id: "edit-04",
    title: "La espera",
    client: "Dolor Films",
    year: 2024,
    duration: 742,
    category: { es: "Cortometraje", en: "Short film" },
    description: {
      es: "Duis aute irure dolor in reprehenderit. Edición narrativa y diseño sonoro.",
      en: "Duis aute irure dolor in reprehenderit. Narrative editing and sound design.",
    },
    media: { alt: { es: "La espera", en: "La espera" }, ratio: "16:9", kind: "video" },
  },
  {
    id: "edit-05",
    title: "Backstage FW24",
    client: "Amet Magazine",
    year: 2024,
    duration: 48,
    category: { es: "Moda", en: "Fashion" },
    description: {
      es: "Excepteur sint occaecat cupidatat. Pieza vertical para redes sociales.",
      en: "Excepteur sint occaecat cupidatat. Vertical piece for social media.",
    },
    media: { alt: { es: "Backstage FW24", en: "Backstage FW24" }, ratio: "16:9", kind: "video" },
  },
  {
    id: "edit-06",
    title: "Territorio",
    client: "Consectetur ONG",
    year: 2023,
    duration: 386,
    category: { es: "Documental", en: "Documentary" },
    description: {
      es: "Sunt in culpa qui officia. Mini documental sobre comunidades costeras.",
      en: "Sunt in culpa qui officia. Short documentary about coastal communities.",
    },
    media: { alt: { es: "Territorio", en: "Territorio" }, ratio: "16:9", kind: "video" },
  },
];

export function formatDuration(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
