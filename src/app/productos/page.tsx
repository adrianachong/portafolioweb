import type { Metadata } from "next";
import { ProductCatalog } from "@/components/products/ProductCatalog";

const description =
  "Productos digitales de Adriana Chong: plantillas y recursos para editores de video en DaVinci Resolve.";

export const metadata: Metadata = {
  title: "Productos Digitales",
  description,
  alternates: { canonical: "/productos" },
  openGraph: { title: "Productos Digitales — Adriana Chong", description, url: "/productos" },
};

export default function ProductosPage() {
  return <ProductCatalog />;
}
