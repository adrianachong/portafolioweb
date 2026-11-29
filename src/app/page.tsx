import type { Metadata } from "next";
import { HeroHome } from "@/components/home/HeroHome";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HeroHome />;
}
