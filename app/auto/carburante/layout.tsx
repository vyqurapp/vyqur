import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calcolo Costo Carburante per Viaggio",
  description:
    "Calcola il costo del carburante per un viaggio in base a distanza, consumo medio e prezzo al litro. Stima litri necessari, costo al km e andata e ritorno.",
  alternates: {
    canonical: "/auto/carburante",
  },
  openGraph: {
    title: "Calcolo Costo Carburante per Viaggio | Vyqur",
    description:
      "Calcola quanto spenderai di carburante per un viaggio e stima litri consumati, costo totale e costo per chilometro.",
    url: "/auto/carburante",
    type: "website",
  },
};

export default function CarburanteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}