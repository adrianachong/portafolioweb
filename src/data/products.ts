import type { DigitalProduct } from "./types";

// Catálogo: plantillas de la tienda de Kit (adriana-chong.kit.com) y libros de Adriana en Amazon.
// Para añadir un producto: copiar sus datos de la página de compra y su imagen a PRODUCT_IMAGES
// en scripts/optimize-media.py.
export const products: DigitalProduct[] = [
  {
    id: "keyboard-pack-editable",
    title: "Keyboard Pack Editable",
    store: "kit",
    url: "https://adriana-chong.kit.com/products/keyboard-pack-editable",
    price: { amount: 1500, currency: "USD" },
    software: "DaVinci Resolve · Fusion",
    description: {
      es: "Teclado animado y editable para escribir títulos tecla por tecla en tus videos.",
      en: "An animated, editable keyboard to type out titles key by key in your videos.",
    },
    includes: [
      {
        es: "Project Archive (.dra) con las composiciones de Fusion en una timeline, listas para copiar y pegar.",
        en: "Project Archive (.dra) with the Fusion compositions on a timeline, ready to copy and paste.",
      },
      {
        es: "Carpeta con archivos .settings para copiar a tu carpeta de Fusion y usarlos con drag-and-drop.",
        en: "Folder of .settings files to copy into your Fusion folder and use with drag-and-drop.",
      },
    ],
    media: {
      src: "/media/products/keyboard-pack-editable.jpg",
      width: 1920,
      height: 1080,
      alt: { es: "Keyboard Pack Editable — teclado editable", en: "Keyboard Pack Editable — editable keyboard" },
      ratio: "16:9",
      kind: "photo",
    },
  },
  {
    id: "storyboarding-journal",
    title: "Storyboarding Journal",
    store: "amazon",
    url: "https://www.amazon.com/dp/B09CB5X7V7",
    software: "Storyboard · 308 pp.",
    description: {
      es: "Cuaderno de storyboard para principiantes, con una guía breve de composición y ángulos de cámara para empezar a planear tus tomas.",
      en: "A storyboarding journal for beginners, with a short composition and camera-angle guide to help you start planning your shots.",
    },
    includes: [
      {
        es: "Guía ilustrada de composición y ángulos de cámara.",
        en: "Illustrated composition and camera-angle guide.",
      },
      {
        es: "300 páginas con recuadros 16:9, espacio para escena, número de toma y duración, y líneas para notas.",
        en: "300 pages of 16:9 boxes with space for scene, shot number and duration, plus lines for notes.",
      },
      {
        es: "Leyenda en cada página para marcar movimientos de cámara y acción.",
        en: "A legend on every page for labeling camera movement and action.",
      },
    ],
    media: {
      src: "/media/products/storyboarding-journal.jpg",
      width: 1000,
      height: 1429,
      alt: { es: "Portada de Storyboarding Journal", en: "Storyboarding Journal cover" },
      ratio: "3:4",
      kind: "photo",
    },
  },
];

export function formatPrice({ amount, currency }: NonNullable<DigitalProduct["price"]>) {
  const value = amount % 100 === 0 ? String(amount / 100) : (amount / 100).toFixed(2);
  return `$${value} ${currency}`;
}
