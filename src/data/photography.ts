import type { AspectRatio, Photo, PhotoGroup, PhotoSeries } from "./types";

// Archivos generados por scripts/optimize-media.py en public/media/photo/<serie>/NN.jpg.
// Cada tupla es [ancho, alto] (ver scripts/media-manifest.json).
type Size = [width: number, height: number];

type SeriesSeed = PhotoSeries & {
  // TODO(Adriana): confirmar el año de cada serie.
  year?: number;
  photos: Size[];
};

/** Orden de los filtros en /fotografia. */
export const photoGroups: PhotoGroup[] = [
  "savannah",
  "mexico",
  "road-trip",
  "analog",
  "long-exposure",
  "macro",
  "street",
  "product",
];

const L = (es: string, en = es) => ({ es, en });

const H: Size = [2048, 1365]; // horizontal 3:2
const V: Size = [1365, 2048]; // vertical 2:3

const seeds: SeriesSeed[] = [
  {
    id: "long-exposure",
    name: L("Larga exposición", "Long Exposure"),
    group: "long-exposure",
    photos: [V, V, [1178, 2048], [1194, 2048]],
  },
  {
    id: "ghosts-of-savannah",
    name: L("Ghosts of Savannah"),
    group: "savannah",
    zine: { pdf: "/media/zine/ghosts-of-savannah.pdf" },
    photos: Array(8).fill([2048, 1538]),
  },
  {
    id: "holga",
    name: L("Holga"),
    group: "analog",
    photos: [[2400, 2268], [2400, 2268], [2400, 2268], [2400, 2250]],
  },
  {
    id: "women-of-mexico",
    name: L("Mujeres de México", "Women of Mexico"),
    group: "mexico",
    photos: [[2048, 1256], [1154, 2048]],
  },
  {
    id: "houses-of-savannah",
    name: L("Houses of Savannah"),
    group: "savannah",
    photos: [V, [2047, 2048], [1538, 2048], H, V, V, V],
  },
  {
    id: "road-trip",
    name: L("Road Trip"),
    group: "road-trip",
    photos: [V, [2048, 1624], [1729, 2048], H, [2048, 1195], H, [2048, 1267]],
  },
  {
    id: "bw-35mm",
    name: L("Blanco y negro 35 mm", "B&W 35mm"),
    group: "analog",
    photos: [[2400, 1591], [1591, 2400], [2400, 1591], [1591, 2400], [1591, 2400], [2400, 1591], [2400, 1591]],
  },
  {
    id: "tybee",
    name: L("Tybee"),
    group: "savannah",
    photos: [V, V, [1316, 2048], H, [1811, 2048], [1366, 2048], [2048, 1453]],
  },
  {
    id: "grecia-isabel",
    name: L("Grecia Isabel Cosmetics"),
    group: "product",
    photos: [[1380, 2048], H, H, V, [1282, 2048]],
  },
  {
    id: "savannah-streets",
    name: L("Calles de Savannah", "Savannah's Streets"),
    group: "savannah",
    photos: [H, H, H, [1575, 2048], V, V, H],
  },
  {
    id: "manzanillo",
    name: L("Manzanillo"),
    group: "mexico",
    photos: [H, [2048, 1309]],
  },
  {
    id: "macro",
    name: L("Macro"),
    group: "macro",
    photos: Array(15).fill(H),
  },
  {
    id: "animal-kingdom",
    name: L("Animal Kingdom"),
    group: "street",
    photos: [H, H, [1393, 2048], V, [1366, 2048]],
  },
  {
    id: "street",
    name: L("Calle", "Street"),
    group: "street",
    photos: [[1447, 2048], V],
  },
  {
    id: "product",
    name: L("Producto", "Product"),
    group: "product",
    photos: [[1080, 1080]],
  },
];

export const photoSeries: PhotoSeries[] = seeds.map(({ id, name, group, zine }) => ({ id, name, group, zine }));

/** Marco aproximado para el placeholder/lightbox; la galería usa el tamaño real. */
function ratioOf([w, h]: Size): AspectRatio {
  const r = w / h;
  if (r > 1.2) return "16:9";
  if (r > 0.9) return "1:1";
  if (r > 0.7) return "3:4";
  return "9:16";
}

// Posición relativa de cada foto dentro de su serie (0–1): ordenar por ella reparte
// las series a lo largo de "Todas" en lugar de agruparlas.
const position = new Map<string, number>();

const bySeries: Photo[] = seeds.flatMap((s) =>
  s.photos.map(([width, height], i): Photo => {
    const n = String(i + 1).padStart(2, "0");
    const id = `${s.id}-${n}`;
    position.set(id, (i + 0.5) / s.photos.length);
    return {
      id,
      title: { es: `${s.name.es} ${n}`, en: `${s.name.en} ${n}` },
      series: s.name,
      seriesId: s.id,
      group: s.group,
      year: s.year,
      media: {
        src: `/media/photo/${s.id}/${n}.jpg`,
        width,
        height,
        alt: { es: `${s.name.es} — fotografía ${n}`, en: `${s.name.en} — photograph ${n}` },
        ratio: ratioOf([width, height]),
        kind: "photo",
      },
    };
  }),
);

// `sort` es estable: a igual posición se respeta el orden de `seeds`.
export const photos: Photo[] = [...bySeries].sort((a, b) => position.get(a.id)! - position.get(b.id)!);

export function getSeries(id: string) {
  return photoSeries.find((s) => s.id === id);
}
