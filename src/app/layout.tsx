import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/nunito";
import "@fontsource-variable/dancing-script";
import "./globals.css";
import { site } from "@/content/content";

export const metadata: Metadata = {
  title: site.title,
  description: "Un regalo de Navidad.",
  // Página privada: que no aparezca en buscadores.
  robots: { index: false, follow: false, nocache: true },
};

export const viewport: Viewport = {
  themeColor: "#08111f",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
