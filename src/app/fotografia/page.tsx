import type { Metadata } from "next";
import { PhotoGallery } from "@/components/photo/PhotoGallery";

const description =
  "Fotografía de Adriana Chong: retrato, moda, editorial y documental.";

export const metadata: Metadata = {
  title: "Fotografía",
  description,
  alternates: { canonical: "/fotografia" },
  openGraph: { title: "Fotografía — Adriana Chong", description, url: "/fotografia" },
};

export default function FotografiaPage() {
  return <PhotoGallery />;
}
