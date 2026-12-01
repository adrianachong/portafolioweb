import type { DigitalProduct } from "./types";

// Catálogo de la tienda de Kit (adriana-chong.kit.com). Para añadir un producto: copiar sus datos de la
// página de Kit y su og:image a PRODUCT_IMAGES en scripts/optimize-media.py.
export const products: DigitalProduct[] = [
  {
    id: "keyboard-pack-editable",
    title: "Keyboard Pack Editable",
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
];

export function formatPrice({ amount, currency }: DigitalProduct["price"]) {
  const value = amount % 100 === 0 ? String(amount / 100) : (amount / 100).toFixed(2);
  return `$${value} ${currency}`;
}
