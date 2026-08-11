import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calcolo Bollo Auto: Stima per kW e Superbollo",
  description:
    "Calcola online una stima del bollo auto in base a kW, classe ambientale, Regione e anno del veicolo. Include anche l'eventuale superbollo.",
  alternates: {
    canonical: "/auto/bollo",
  },
  openGraph: {
    title: "Calcolo Bollo Auto: Stima per kW e Superbollo | Vyqur",
    description:
      "Stima il bollo auto e l'eventuale superbollo inserendo potenza, classe ambientale, Regione e anno del veicolo.",
    url: "/auto/bollo",
    type: "website",
  },
};

export default function BolloLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}