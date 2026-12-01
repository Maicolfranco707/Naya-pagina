import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import Analytics from "@/components/layout/Analytics";
import Particulas from "@/components/campana/Particulas";
import SelloCampana from "@/components/campana/SelloCampana";
import { TemaProvider } from "@/components/campana/TemaProvider";
import { SITIO } from "@/utils/sitio";
import { leerConfigTema } from "@/utils/tema-servidor";
import { temaVigente } from "@/utils/temas";

// Textos: DM Sans (cálida y legible). Títulos: Fraunces (serif con carácter).
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

const DESCRIPCION = "Cosmética natural para tu cabello y tu piel: shampoos de romero y cayena, ampolletas y mantequillas corporales. Hecho en Medellín, envíos a toda Colombia.";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: "NAYA | Renovación profunda en tu piel",
  description: DESCRIPCION,
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "NAYA Cosmética Natural",
    title: "NAYA | Cosmética natural para tu cabello y tu piel",
    description: DESCRIPCION,
    images: [{ url: "/og-naya.jpg", width: 1200, height: 630, alt: "NAYA Cosmética Natural" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NAYA | Cosmética natural para tu cabello y tu piel",
    description: DESCRIPCION,
    images: ["/og-naya.jpg"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const configTema = await leerConfigTema();
  const tema = temaVigente(configTema);
  // Los colores del tema quedan como variables CSS para la franja de arriba, el sello y las tarjetas.
  const coloresTema = tema
    ? ({ "--tema-fondo": tema.colores.fondo, "--tema-texto": tema.colores.texto, "--tema-acento": tema.colores.acento } as React.CSSProperties)
    : undefined;
  return (
    <html lang="es">
      <body className={`${dmSans.variable} ${fraunces.variable} font-sans`} data-tema={tema?.id} style={coloresTema}>
        <TemaProvider config={configTema}>
          {children}
          <Particulas />
          <SelloCampana />
        </TemaProvider>
        <Analytics />
      </body>
    </html>
  );
}