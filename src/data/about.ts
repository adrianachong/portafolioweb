import type { Biography, Localized, Recognition } from "./types";

export const biography: Biography = {
  portrait: {
    src: "/media/about/portrait.jpg",
    width: 1603,
    height: 2400,
    alt: { es: "Retrato de Adriana Chong", en: "Portrait of Adriana Chong" },
    ratio: "4:5",
    kind: "photo",
  },
  cv: "/media/cv/adriana-chong-cv.pdf",
  // Texto original de Adriana (EN); el primer párrafo se muestra destacado.
  paragraphs: [
    {
      es: "¡Hola! Soy Adriana Melissa Chong García. Nací en Honduras y me mudé a México a los 15 años.",
      en: "Hi! I’m Adriana Melissa Chong Garcia. I was born in Honduras and moved to Mexico when I was 15 years old.",
    },
    {
      es: "Esa mudanza despertó mi pasión por la fotografía. Empecé a capturar todo lo que me rodeaba para compartirlo con mis mejores amigas que se quedaron en casa. En el proceso, sentí curiosidad por mejorar mis habilidades, y eso me llevó a explorar a fondo el arte de la fotografía.",
      en: "That move sparked my passion for photography. I started capturing everything around me to share with my best friends back home. In the process, I became curious about how to improve my skills, which led me to explore the art of photography in depth.",
    },
    {
      es: "A medida que crecía mi confianza, también crecía mi curiosidad. Empecé a preguntarme: si un video es una ilusión de movimiento creada por imágenes que se reproducen una tras otra, ¿cómo se hacen las películas? Esa pregunta me abrió la puerta al cine, donde descubrí un mundo nuevo de expresión creativa.",
      en: "As my confidence grew, so did my curiosity. I started asking myself: if a video is an illusion of movement created by images played close together, how are films made? That question opened the door to filmmaking, where I discovered a whole new world of creative expression.",
    },
    {
      es: "Hoy, mi trabajo tiene sus raíces en contar historias, ya sea con imágenes fijas o en movimiento. Me apasiona crear imágenes que conecten con las personas, y siempre busco nuevas oportunidades para aprender, colaborar y crecer como artista.",
      en: "Today, my work is rooted in storytelling, whether through still images or moving pictures. I’m passionate about creating visuals that connect with people, and I’m always seeking new opportunities to learn, collaborate, and grow as an artist.",
    },
  ],
  facts: {
    // Según su CV 2025.
    base: { es: "Savannah, GA · Guadalajara, MX", en: "Savannah, GA · Guadalajara, MX" },
    disciplines: {
      es: "Fotografía · Cinematografía · Edición",
      en: "Photography · Cinematography · Editing",
    },
    languages: { es: "Español · Inglés", en: "Spanish · English" },
    education: { es: "SCAD — Licenciatura (BFA) en Cine y TV", en: "SCAD — BFA in Film and TV" },
  },
};

const CERT = { es: "Certificación", en: "Certification" };

const cert = (file: string, title: string): Recognition["media"] => ({
  src: `/media/certs/${file}.jpg`,
  width: 1600,
  height: 1238,
  alt: { es: `Certificado: ${title}`, en: `Certificate: ${title}` },
  ratio: "16:9",
  kind: "photo",
});

const MONTHS: Array<[string, string]> = [
  ["ene", "Jan"], ["feb", "Feb"], ["mar", "Mar"], ["abr", "Apr"], ["may", "May"], ["jun", "Jun"],
  ["jul", "Jul"], ["ago", "Aug"], ["sep", "Sep"], ["oct", "Oct"], ["nov", "Nov"], ["dic", "Dec"],
];

/** Fecha corta localizada: `date(2025, 4, 12)` → "12 abr 2025" / "Apr 12, 2025"; sin día → "abr 2025". */
const date = (year: number, month: number, day?: number): Localized => {
  const [es, en] = MONTHS[month - 1];
  return day ? { es: `${day} ${es} ${year}`, en: `${en} ${day}, ${year}` } : { es: `${es} ${year}`, en: `${en} ${year}` };
};

const FLICKR = { es: "Destacada en Flickr Explore", en: "Featured on Flickr Explore" };
const PHOTOCROWD = { es: "Concurso", en: "Contest" };

const flickr = (photo: string, year: number, month: number, day: number): Recognition => ({
  id: `rec-flickr-${photo}`,
  group: "photography",
  year,
  date: date(year, month, day),
  title: FLICKR,
  event: "Flickr",
  category: { es: "Selección", en: "Selection" },
  href: `https://www.flickr.com/photos/195836871@N04/${photo}/`,
});

const photocrowd = (
  slug: string,
  title: Localized,
  project: string,
  year: number,
  month: number,
): Recognition => ({
  id: `rec-photocrowd-${slug}`,
  group: "photography",
  year,
  date: date(year, month),
  title,
  event: "Photocrowd",
  category: PHOTOCROWD,
  project,
  href: `https://www.photocrowd.com/photos/${slug}/`,
});

// Reconocimientos y menciones de su portafolio anterior (Google Sites), de lo más reciente a lo más antiguo.
export const recognitions: Recognition[] = [
  {
    id: "rec-voyage-atl",
    group: "press",
    year: 2026,
    date: date(2026, 8, 5),
    title: { es: "Entrevista: Meet Adriana Chong", en: "Interview: Meet Adriana Chong" },
    event: "VoyageATL",
    category: { es: "Prensa", en: "Press" },
    href: "https://voyageatl.com/interview/meet-adriana-chong-of-atlanta",
  },
  flickr("54447171931", 2025, 4, 12),
  photocrowd("tybee-lighthouse-10870051.d29635a1a", { es: "Expert Commended", en: "Expert Commended" }, "Tybee Lighthouse", 2025, 3),
  photocrowd("succulent-10756161.f118bee2c", { es: "Expert Commended", en: "Expert Commended" }, "Succulent", 2025, 2),
  photocrowd("celebrating-st-patricks-10749362.00bf2d4dc", { es: "Crowd Top 50%", en: "Crowd Top 50%" }, "Celebrating St. Patrick’s", 2025, 2),
  photocrowd("bird-on-rocks-10603885.ced289f71", { es: "Judge Commended", en: "Judge Commended" }, "Bird on Rocks", 2025, 1),
  photocrowd("sunset-in-manzanillo-10603928.afa1026c0", { es: "Judge Merit", en: "Judge Merit" }, "Sunset in Manzanillo", 2025, 1),
  flickr("54223215200", 2024, 12, 24),
  photocrowd("coffee-grounds-10603937.0a8207767", { es: "Crowd Top 50%", en: "Crowd Top 50%" }, "Coffee Grounds", 2024, 12),
  flickr("52329659341", 2022, 9, 3),
  {
    id: "rec-motion-graphics",
    group: "certification",
    year: 2025,
    title: { es: "Motion Graphics con After Effects", en: "Motion Graphics with After Effects" },
    event: "LinkedIn Learning",
    category: CERT,
    media: cert("motion-graphics-after-effects", "Motion Graphics con After Effects"),
  },
  {
    id: "rec-adobe-photoshop",
    group: "certification",
    year: 2022,
    title: {
      es: "Adobe Certified Professional — Photoshop",
      en: "Adobe Certified Professional — Photoshop",
    },
    event: "Adobe",
    category: CERT,
    media: cert("adobe-photoshop", "Adobe Certified Professional — Photoshop"),
  },
  {
    id: "rec-after-effects",
    group: "certification",
    year: 2022,
    title: { es: "After Effects esencial", en: "After Effects Essential Training" },
    event: "LinkedIn Learning",
    category: CERT,
    media: cert("after-effects-2021", "After Effects 2021 esencial"),
  },
  {
    id: "rec-creative-worldbuilding",
    group: "certification",
    year: 2021,
    title: { es: "Creative Worldbuilding", en: "Creative Worldbuilding" },
    event: "Tecnológico de Monterrey",
    category: { es: "Taller", en: "Workshop" },
    media: cert("creative-worldbuilding", "Creative Worldbuilding"),
  },
];
