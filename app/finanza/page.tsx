import type { Metadata } from "next";

import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";
import ToolCard from "../../components/ToolCard";
import ToolGrid from "../../components/ToolGrid";

import { financeTools } from "./tools";

export const metadata: Metadata = {
  title: "Strumenti e calcolatori Finanza",
  description:
    "Calcola interessi, mutui, prestiti, PAC, rendimenti e obiettivi finanziari con simulatori semplici e trasparenti.",
  alternates: {
    canonical: "/finanza",
  },
  openGraph: {
    title: "Strumenti e calcolatori Finanza | Vyqur",
    description:
      "Simulatori pratici per risparmio, investimenti, prestiti e pianificazione finanziaria.",
    url: "/finanza",
    type: "website",
  },
};

export default function FinanzaPage() {
  return (
    <CategoryLayout
      category="Finanza"
      icon="💰"
      title="Strumenti per risparmio, investimenti, prestiti e pianificazione finanziaria."
      description="Calcola interessi, rate, rendimenti e obiettivi economici con simulatori semplici e trasparenti."
      toolCount={financeTools.length}
      popularLinks={[
        {
          label: "Interesse composto",
          href: "/finanza/interesse-composto",
        },
        {
          label: "Mutuo",
          href: "/finanza/mutuo",
        },
      ]}
    >
      <CategorySection
        eyebrow="Strumenti Finanza"
        title="Scegli quello che ti serve"
        description="Calcolatori e simulatori per confrontare scenari finanziari in modo chiaro."
      >
        <ToolGrid>
          {financeTools.map((strumento) => (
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
        title="Simulazioni finanziarie più facili da leggere"
        description="Vyqur mostra risultati e scenari in modo chiaro, senza confondere una simulazione con una previsione certa o con una consulenza finanziaria."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Confronta scenari" icon="📊">
            <p>
              Modifica importi, tassi, durata e versamenti per capire come
              cambiano i risultati nel tempo.
            </p>
          </InfoBox>

          <InfoBox title="Costi e rendimenti" icon="💶">
            <p>
              Valuta interessi, rate e crescita del capitale usando dati
              inseriti direttamente da te.
            </p>
          </InfoBox>

          <InfoBox title="Stime, non promesse" icon="🧠">
            <p>
              Rendimenti futuri, tassi e condizioni reali possono cambiare:
              i risultati servono per orientarsi e confrontare ipotesi.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione Finanza"
            items={[
              {
                question: "I risultati sono garantiti?",
                answer:
                  "No. I simulatori mostrano scenari basati sui dati inseriti. Rendimenti, tassi, costi e condizioni reali possono essere diversi.",
              },
              {
                question: "Posso usare i calcoli come consulenza finanziaria?",
                answer:
                  "No. Gli strumenti hanno finalità informative e di simulazione e non sostituiscono una consulenza professionale personalizzata.",
              },
              {
                question: "Posso modificare i parametri?",
                answer:
                  "Sì. L'obiettivo è permetterti di confrontare facilmente più scenari cambiando importi, durata, tassi e altri dati rilevanti.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}