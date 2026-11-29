import type { Metadata } from "next";
import { Biography } from "@/components/about/Biography";
import { RecognitionTimeline } from "@/components/about/RecognitionTimeline";

const description =
  "Biografía de Adriana Chong, fotógrafa, cinefotógrafa y editora de video, y sus menciones y reconocimientos.";

export const metadata: Metadata = {
  title: "Sobre mí",
  description,
  alternates: { canonical: "/sobre-mi" },
  openGraph: { title: "Sobre mí — Adriana Chong", description, url: "/sobre-mi", type: "profile" },
};

export default function SobreMiPage() {
  return (
    <>
      <Biography />
      <RecognitionTimeline />
    </>
  );
}
