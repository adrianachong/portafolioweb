import type { Metadata } from "next";
import { ContactView } from "@/components/contact/ContactView";

const description =
  "Contacta a Adriana Chong para proyectos de fotografía, cinematografía o edición de video.";

export const metadata: Metadata = {
  title: "Contacto",
  description,
  alternates: { canonical: "/contacto" },
  openGraph: { title: "Contacto — Adriana Chong", description, url: "/contacto" },
};

export default function ContactoPage() {
  return <ContactView />;
}
