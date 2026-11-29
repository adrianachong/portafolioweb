import type { AspectRatio, Photo } from "./types";

type Seed = [title: string, series: [string, string], year: number, ratio: AspectRatio];

const seeds: Seed[] = [
  ["Mar de fondo", ["Retrato", "Portrait"], 2025, "4:5"],
  ["Hora azul", ["Paisaje", "Landscape"], 2025, "16:9"],
  ["Ana, estudio", ["Retrato", "Portrait"], 2024, "3:4"],
  ["Textil", ["Editorial", "Editorial"], 2024, "1:1"],
  ["Mercado", ["Documental", "Documentary"], 2024, "4:5"],
  ["Ventana norte", ["Editorial", "Editorial"], 2023, "3:4"],
  ["Ruta 15", ["Documental", "Documentary"], 2023, "16:9"],
  ["Plata", ["Moda", "Fashion"], 2023, "4:5"],
  ["Sombra larga", ["Retrato", "Portrait"], 2022, "1:1"],
  ["Café, 7 a.m.", ["Documental", "Documentary"], 2022, "3:4"],
  ["Lino", ["Moda", "Fashion"], 2022, "4:5"],
  ["Verano", ["Paisaje", "Landscape"], 2021, "16:9"],
];

export const photos: Photo[] = seeds.map(([title, [es, en], year, ratio], i) => ({
  id: `photo-${String(i + 1).padStart(2, "0")}`,
  title: { es: title, en: title },
  series: { es, en },
  year,
  media: {
    alt: { es: `${title} — fotografía`, en: `${title} — photograph` },
    ratio,
    kind: "photo",
  },
}));
