import type { Metadata } from "next";

import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";
import ToolCard from "../../components/ToolCard";
import ToolGrid from "../../components/ToolGrid";

import { autoTools } from "./tools";

export const metadata: Metadata = {
  title: "Strumenti e calcolatori Auto",
  description:
    "Calcola carburante, bollo, assicurazione, finanziamento e costi annuali dell'auto con strumenti semplici e trasparenti.",
  alternates: {
    canonical: "/auto",
  },
  openGraph: {
    title: "Strumenti e calcolatori Auto | Vyqur",
    description:
      "Strumenti pratici per capire quanto costa davvero usare, acquistare e mantenere un'auto.",
    url: "/auto",
    type: "website",
  },
};

export default function AutoPage() {
  return (
    <CategoryLayout
      category="Auto"
      icon="🚗"
      title="Strumenti per capire quanto costa davvero usare e mantenere un'auto."
      description="Calcola carburante, bollo, assicurazione, finanziamento e costi annuali con strumenti semplici e trasparenti."
      toolCount={autoTools.length}
      popularLinks={[
        {
          label: "Calcolo carburante",
          href: "/auto/carburante",
        },
        {
          label: "Calcolo bollo",
          href: "/auto/bollo",
        },
      ]}
    >
      <CategorySection
        eyebrow="Strumenti Auto"
        title="Scegli quello che ti serve"
        description="Calcolatori e simulatori per analizzare le principali spese legate all'auto."
      >
        <ToolGrid>
          {autoTools.map((strumento) => (
            <ToolCard
              key={strumento.id}
              title={strumento.title}
              description={strumento.description}
              icon={strumento.icon}
              href={strumento.href}
              category={strumento.category}
            />
          ))}
        </ToolGrid>
      </CategorySection>

      <CategorySection
        eyebrow="Metodo Vyqur"
        title="Costi auto più facili da confrontare"
        description="Vyqur separa le principali voci di spesa per aiutarti a capire quanto incide davvero ogni costo."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Costi di utilizzo" icon="⛽">
            <p>
              Stima il costo del carburante in base a distanza, consumo e prezzo
              alla pompa.
            </p>
          </InfoBox>

          <InfoBox title="Costi fissi" icon="🧾">
            <p>
              Tieni separati bollo, assicurazione e altre spese ricorrenti per
              avere una visione più chiara.
            </p>
          </InfoBox>

          <InfoBox title="Acquisto e finanziamento" icon="💳">
            <p>
              Confronta importo finanziato, durata, rata e costo complessivo
              senza confondere una simulazione con un preventivo reale.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione Auto"
            items={[
              {
                question: "I costi calcolati sono esatti?",
                answer:
                  "No. Sono stime basate sui dati inseriti. Prezzi carburante, assicurazione, manutenzione e altri costi possono variare.",
              },
              {
                question: "Il calcolo del bollo è definitivo?",
                answer:
                  "No. Il bollo dipende da diversi fattori e va sempre verificato con le fonti ufficiali competenti.",
              },
              {
                question: "Il finanziamento mostrato è un preventivo?",
                answer:
                  "No. È una simulazione. Le condizioni reali dipendono dal finanziatore, dal profilo del cliente e dal contratto.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}