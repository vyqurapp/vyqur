import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calcolo Stipendio Netto dalla RAL",
  description:
    "Calcola lo stipendio netto dalla RAL e stima il netto mensile e annuale considerando contributi, IRPEF, detrazioni, addizionali e mensilità.",
  alternates: {
    canonical: "/lavoro/stipendio",
  },
  openGraph: {
    title: "Calcolo Stipendio Netto dalla RAL | Vyqur",
    description:
      "Passa dalla RAL allo stipendio netto e ottieni una stima del netto mensile e annuale.",
    url: "/lavoro/stipendio",
    type: "website",
  },
};

export default function StipendioLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}