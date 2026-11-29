import type { Biography, Recognition } from "./types";

export const biography: Biography = {
  portrait: {
    alt: { es: "Retrato de Adriana Chong", en: "Portrait of Adriana Chong" },
    ratio: "4:5",
    kind: "photo",
  },
  paragraphs: [
    {
      es: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adriana Chong es fotógrafa, cinefotógrafa y editora de video. Su trabajo se mueve entre la ficción, el documental y la imagen editorial.",
      en: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adriana Chong is a photographer, cinematographer and video editor. Her work moves between fiction, documentary and editorial imagery.",
    },
    {
      es: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ha rodado en formatos digitales y analógicos, buscando siempre una luz honesta y un encuadre que respire.",
      en: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. She has shot on digital and analog formats, always looking for honest light and framing that breathes.",
    },
    {
      es: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. En la sala de edición construye ritmo y emoción, cuidando cada corte como parte de la fotografía.",
      en: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris. In the edit suite she builds rhythm and emotion, treating every cut as part of the cinematography.",
    },
    {
      es: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. Actualmente colabora con directores, marcas y artistas independientes.",
      en: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore. She currently collaborates with directors, brands and independent artists.",
    },
  ],
  facts: {
    base: { es: "Ciudad de México, MX", en: "Mexico City, MX" },
    disciplines: {
      es: "Fotografía · Cinematografía · Edición",
      en: "Photography · Cinematography · Editing",
    },
    languages: { es: "Español · Inglés", en: "Spanish · English" },
  },
};

export const recognitions: Recognition[] = [
  {
    id: "rec-01",
    year: 2025,
    title: { es: "Mejor Fotografía", en: "Best Cinematography" },
    event: "Lorem Film Festival",
    category: { es: "Premio", en: "Award" },
    project: "Marea Baja",
  },
  {
    id: "rec-02",
    year: 2024,
    title: { es: "Selección Oficial", en: "Official Selection" },
    event: "Festival Internacional Ipsum",
    category: { es: "Cortometraje", en: "Short film" },
    project: "Grano Fino",
  },
  {
    id: "rec-03",
    year: 2024,
    title: { es: "Mención Honorífica", en: "Honorable Mention" },
    event: "Dolor Photo Awards",
    category: { es: "Retrato", en: "Portrait" },
  },
  {
    id: "rec-04",
    year: 2023,
    title: { es: "Finalista", en: "Finalist" },
    event: "Muestra Sit Amet de Videoclip",
    category: { es: "Edición", en: "Editing" },
    project: "Ecos",
  },
  {
    id: "rec-05",
    year: 2022,
    title: { es: "Beca de Producción", en: "Production Grant" },
    event: "Fondo Consectetur para las Artes",
    category: { es: "Beca", en: "Grant" },
  },
];
