import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aide en santé mentale – Québec",
  description:
    "Ressources et information sur les différentes formes d'aide en santé mentale disponibles au Québec.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
