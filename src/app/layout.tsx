import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Inter } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Timecode } from "@/components/layout/Timecode";
import { Providers } from "@/components/providers/Providers";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Fotografía, Cinematografía y Edición`,
    template: `%s — ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  keywords: [
    "Adriana Chong",
    "fotógrafa",
    "cinefotógrafa",
    "directora de fotografía",
    "editora de video",
    "cinematografía",
    "portafolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    alternateLocale: ["en_US"],
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Fotografía, Cinematografía y Edición`,
    description: SITE_DESCRIPTION,
    // La imagen la aporta src/app/opengraph-image.jpg (convención de Next).
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#070707",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${inter.variable} ${bodoni.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-ink text-fg">
        <Providers>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <Timecode />
        </Providers>
      </body>
    </html>
  );
}
