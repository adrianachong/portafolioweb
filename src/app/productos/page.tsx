import type { Metadata } from "next";
import { ProductCatalog } from "@/components/products/ProductCatalog";

const description =
  "Productos de Adriana Chong: plantillas para editores de video en DaVinci Resolve y su Storyboarding Journal.";

export const metadata: Metadata = {
  title: "Productos",
  description,
  alternates: { canonical: "/productos" },
  openGraph: { title: "Productos — Adriana Chong", description, url: "/productos" },
};

export default function ProductosPage() {
  return <ProductCatalog />;
}
