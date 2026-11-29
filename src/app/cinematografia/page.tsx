import type { Metadata } from "next";
import { CinemaHero } from "@/components/cinema/CinemaHero";
import { ProjectGrid } from "@/components/cinema/ProjectGrid";

const description =
  "Dirección de fotografía de Adriana Chong en cámaras digitales y cine analógico: cortometrajes, videoclips y comerciales.";

export const metadata: Metadata = {
  title: "Cinematografía",
  description,
  alternates: { canonical: "/cinematografia" },
  openGraph: { title: "Cinematografía — Adriana Chong", description, url: "/cinematografia" },
};

export default function CinematografiaPage() {
  return (
    <>
      <CinemaHero />
      <ProjectGrid id="digital" format="digital" />
      <ProjectGrid id="analogica" format="analog" />
    </>
  );
}
