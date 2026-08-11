import type { Metadata } from "next";

import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";
import ToolCard from "../../components/ToolCard";
import ToolGrid from "../../components/ToolGrid";

import { documentiTools } from "./tools";

export const metadata: Metadata = {
  title: "Strumenti e generatori Documenti",
  description:
    "Crea preventivi, ricevute, curriculum e lettere di dimissioni con strumenti semplici, ordinati e pronti da rileggere o stampare.",
  alternates: {
    canonical: "/documenti",
  },
  openGraph: {
    title: "Strumenti e generatori Documenti | Vyqur",
    description:
      "Strumenti pratici per creare preventivi, ricevute, curriculum e comunicazioni ordinate.",
    url: "/documenti",
    type: "website",
  },
};

export default function DocumentiPage() {
  return (
    <CategoryLayout
      category="Documenti"
      icon="📄"
      title="Strumenti pratici per creare documenti semplici e ordinati."
      description="Prepara preventivi, ricevute, curriculum e comunicazioni con modelli facili da compilare, rileggere e stampare."
      toolCount={documentiTools.length}
      popularLinks={[
        {
          label: "Generatore preventivo",
          href: "/documenti/preventivo",
        },
        {
          label: "Curriculum base",
          href: "/documenti/curriculum-base",
        },
      ]}
    >
      <CategorySection
        eyebrow="Strumenti Documenti"
        title="Scegli quello che ti serve"
        description="Generatori semplici per partire da una struttura ordinata e adattarla al tuo caso."
      >
        <ToolGrid>
          {documentiTools.map((strumento) => (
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
        title="Documenti semplici da compilare e rileggere"
        description="L'obiettivo è aiutarti a partire da una struttura ordinata, lasciandoti sempre il controllo finale sul contenuto."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Compila i dati" icon="✍️">
            <p>
              Inserisci solo le informazioni necessarie e lascia che lo
              strumento organizzi il documento.
            </p>
          </InfoBox>

          <InfoBox title="Controlla prima di usare" icon="🔎">
            <p>
              Ogni documento va sempre riletto e adattato al proprio caso
              concreto prima dell'utilizzo.
            </p>
          </InfoBox>

          <InfoBox title="Struttura chiara" icon="🧾">
            <p>
              Modelli leggibili, campi ordinati e risultati facili da
              controllare e stampare.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione Documenti"
            items={[
              {
                question:
                  "I documenti generati hanno valore legale automatico?",
                answer:
                  "No. Gli strumenti aiutano a creare una bozza o una struttura. Validità, requisiti e forma possono dipendere dal caso concreto.",
              },
              {
                question: "Posso modificare il testo finale?",
                answer:
                  "Sì. L'obiettivo è permetterti di partire da una base ordinata e poi adattarla al tuo caso.",
              },
              {
                question: "Posso stampare i documenti?",
                answer:
                  "Sì. Gli strumenti della sezione Documenti producono risultati pensati per essere riletti e stampati facilmente.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}