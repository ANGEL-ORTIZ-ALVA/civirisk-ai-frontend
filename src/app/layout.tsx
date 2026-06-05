import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CiviRisk AI",
  description: "Plataforma web para reportes ciudadanos y análisis de riesgo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}