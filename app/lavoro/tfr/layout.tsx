import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calcolo TFR Maturato Online",
  description:
    "Calcola una stima del TFR maturato in base a retribuzione annua, anni e mesi lavorati, TFR già accantonato e rivalutazione.",
  alternates: {
    canonical: "/lavoro/tfr",
  },
  openGraph: {
    title: "Calcolo TFR Maturato Online | Vyqur",
    description:
      "Stima il trattamento di fine rapporto maturato e la rivalutazione del TFR già accantonato.",
    url: "/lavoro/tfr",
    type: "website",
  },
};

export default function TfrLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}