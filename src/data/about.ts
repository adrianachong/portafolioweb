import type { Biography, Recognition } from "./types";

export const biography: Biography = {
  portrait: {
    src: "/media/about/portrait.jpg",
    width: 1365,
    height: 1667,
    alt: { es: "Retrato de Adriana Chong", en: "Portrait of Adriana Chong" },
    ratio: "4:5",
    kind: "photo",
  },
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
    base: { es: "Ciudad de México, MX", en: "Mexico City, MX" },
    disciplines: {
      es: "Fotografía · Cinematografía · Edición",
      en: "Photography · Cinematography · Editing",
    },
    languages: { es: "Español · Inglés", en: "Spanish · English" },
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

// TODO(Adriana): añadir premios y selecciones en festivales cuando los comparta.
export const recognitions: Recognition[] = [
  {
    id: "rec-motion-graphics",
    year: 2025,
    title: { es: "Motion Graphics con After Effects", en: "Motion Graphics with After Effects" },
    event: "LinkedIn Learning",
    category: CERT,
    media: cert("motion-graphics-after-effects", "Motion Graphics con After Effects"),
  },
  {
    id: "rec-adobe-photoshop",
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
    year: 2022,
    title: { es: "After Effects esencial", en: "After Effects Essential Training" },
    event: "LinkedIn Learning",
    category: CERT,
    media: cert("after-effects-2021", "After Effects 2021 esencial"),
  },
  {
    id: "rec-creative-worldbuilding",
    year: 2021,
    title: { es: "Creative Worldbuilding", en: "Creative Worldbuilding" },
    event: "Tecnológico de Monterrey",
    category: { es: "Taller", en: "Workshop" },
    media: cert("creative-worldbuilding", "Creative Worldbuilding"),
  },
];
