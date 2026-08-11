import type { Metadata } from "next";

import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";
import ToolCard from "../../components/ToolCard";
import ToolGrid from "../../components/ToolGrid";

import { saluteTools } from "./tools";

export const metadata: Metadata = {
  title: "Strumenti e calcolatori Salute",
  description:
    "Calcola BMI, fabbisogno calorico, idratazione e sonno con strumenti semplici e orientativi dedicati a salute e benessere.",
  alternates: {
    canonical: "/salute",
  },
  openGraph: {
    title: "Strumenti e calcolatori Salute | Vyqur",
    description:
      "Strumenti semplici per conoscere meglio alcuni parametri di salute e benessere, senza sostituire una valutazione medica.",
    url: "/salute",
    type: "website",
  },
};

export default function SalutePage() {
  return (
    <CategoryLayout
      category="Salute"
      icon="❤️"
      title="Strumenti semplici per conoscere meglio alcuni parametri di salute e benessere."
      description="Calcola BMI, fabbisogno calorico, idratazione e sonno con strumenti chiari e facili da usare."
      toolCount={saluteTools.length}
      popularLinks={[
        {
          label: "Calcolo BMI",
          href: "/salute/bmi",
        },
        {
          label: "Fabbisogno calorico",
          href: "/salute/fabbisogno-calorico",
        },
      ]}
    >
      <CategorySection
        eyebrow="Strumenti Salute"
        title="Scegli quello che ti serve"
        description="Strumenti orientativi per comprendere meglio alcuni parametri legati a salute e benessere quotidiano."
      >
        <ToolGrid>
          {saluteTools.map((strumento) => (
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
        title="Indicatori chiari, senza confonderli con diagnosi"
        description="Gli strumenti della sezione Salute servono per orientarsi e comprendere meglio alcuni valori, non per sostituire valutazioni mediche."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Stime orientative" icon="📊">
            <p>
              I risultati aiutano a leggere alcuni parametri in modo semplice,
              ma non rappresentano diagnosi o prescrizioni.
            </p>
          </InfoBox>

          <InfoBox title="Dati personali" icon="🧍">
            <p>
              Peso, altezza, età e attività possono cambiare molto il risultato
              da persona a persona.
            </p>
          </InfoBox>

          <InfoBox title="Quando serve un professionista" icon="🩺">
            <p>
              In presenza di sintomi, patologie, terapie o esigenze specifiche
              è necessario rivolgersi a un professionista sanitario.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione Salute"
            items={[
              {
                question: "Questi strumenti sostituiscono un medico?",
                answer:
                  "No. Forniscono solo stime e informazioni orientative e non possono sostituire una valutazione sanitaria.",
              },
              {
                question: "Posso usare i risultati per cambiare dieta o terapia?",
                answer:
                  "Non come unica base decisionale. Per dieta, terapia o condizioni cliniche è meglio confrontarsi con un professionista qualificato.",
              },
              {
                question: "Gli strumenti Salute sono tutti diagnostici?",
                answer:
                  "No. Sono strumenti informativi e orientativi pensati per aiutarti a comprendere meglio alcuni valori e abitudini quotidiane.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}