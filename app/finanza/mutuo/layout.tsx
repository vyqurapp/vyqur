import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calcolo Mutuo: Rata, Interessi e Ammortamento",

  description:
    "Calcola online la rata del mutuo, gli interessi totali e il costo complessivo. Simula durata, TAN, anticipo e piano di ammortamento.",

  alternates: {
    canonical: "/finanza/mutuo",
  },

  openGraph: {
    title: "Calcolo Mutuo: Rata, Interessi e Ammortamento | Vyqur",
    description:
      "Simula gratuitamente la rata del mutuo, gli interessi, il costo complessivo e il piano di ammortamento.",
    url: "/finanza/mutuo",
    type: "website",
  },
};

export default function MutuoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}