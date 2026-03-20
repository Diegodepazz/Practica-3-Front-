import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Práctica 3 - Catálogo de productos",
  description: "Plataforma de gestión de productos con Next.js",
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