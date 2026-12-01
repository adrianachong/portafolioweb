import type { Metadata } from "next";
import { ReelGrid } from "@/components/edit/ReelGrid";

const description =
  "Edición de video de Adriana Chong: motion graphics, composición, spots y supers para TV y contenido para YouTube.";

export const metadata: Metadata = {
  title: "Edición",
  description,
  alternates: { canonical: "/edicion" },
  openGraph: { title: "Edición — Adriana Chong", description, url: "/edicion" },
};

export default function EdicionPage() {
  return <ReelGrid />;
}
