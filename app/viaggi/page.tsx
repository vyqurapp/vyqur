import type { Metadata } from "next";

import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";
import ToolCard from "../../components/ToolCard";
import ToolGrid from "../../components/ToolGrid";

import { viaggiTools } from "./tools";

export const metadata: Metadata = {
  title: "Strumenti e calcolatori Viaggi",
  description:
    "Calcola il budget del viaggio, prepara la valigia e organizza meglio costi e preparativi con strumenti semplici e pratici.",
  alternates: {
    canonical: "/viaggi",
  },
  openGraph: {
    title: "Strumenti e calcolatori Viaggi | Vyqur",
    description:
      "Strumenti pratici per organizzare budget, preparativi e scelte di viaggio in modo più semplice.",
    url: "/viaggi",
    type: "website",
  },
};

const strumentiPianificati = [
  {
    id: "budget-viaggio",
    titolo: "Budget viaggio",
    descrizione:
      "Stima il costo totale del viaggio e il budget per persona e per giorno.",
    icona: "💰",
  },
  {
    id: "trova-viaggio-economico",
    titolo: "Trova il viaggio più economico",
    descrizione:
      "Confronta opzioni di viaggio tra treno, pullman e aereo per trovare la soluzione più conveniente.",
    icona: "🎫",
  },
  {
    id: "checklist-valigia",
    titolo: "Checklist valigia",
    descrizione:
      "Crea una lista personalizzata in base a durata, destinazione e tipo di viaggio.",
    icona: "🧳",
  },
];

export default function ViaggiPage() {
  const idsDisponibili = new Set(
    viaggiTools.map((strumento) => strumento.id),
  );

  const strumentiInArrivo = strumentiPianificati.filter(
    (strumento) => !idsDisponibili.has(strumento.id),
  );

  return (
    <CategoryLayout
      category="Viaggi"
      icon="✈️"
      title="Strumenti pratici per organizzare viaggi, spese e preparativi."
      description="Calcola il budget, prepara la valigia e confronta opzioni di viaggio in modo più semplice."
      toolCount={viaggiTools.length}
      popularLinks={[
        {
          label: "Budget viaggio",
          href: "/viaggi/budget-viaggio",
        },
        {
          label: "Checklist valigia",
          href: "/viaggi/checklist-valigia",
        },
      ]}
    >
      {viaggiTools.length > 0 && (
        <CategorySection
          eyebrow="Strumenti Viaggi"
          title="Scegli quello che ti serve"
          description="Strumenti pratici per organizzare budget, preparativi e altri aspetti del viaggio."
        >
          <ToolGrid>
            {viaggiTools.map((strumento) => (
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
      )}

      {strumentiInArrivo.length > 0 && (
        <CategorySection
          eyebrow="Prossimamente"
          title="I prossimi strumenti della categoria Viaggi"
          description="Quando uno strumento viene pubblicato, sparisce automaticamente da questa sezione."
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {strumentiInArrivo.map((strumento) => (
              <article
                key={strumento.id}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <p className="text-4xl">{strumento.icona}</p>

                <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                  In arrivo
                </p>

                <h2 className="mt-3 text-2xl font-black text-slate-950">
                  {strumento.titolo}
                </h2>

                <p className="mt-3 leading-7 text-slate-800">
                  {strumento.descrizione}
                </p>
              </article>
            ))}
          </div>
        </CategorySection>
      )}

      <CategorySection
        eyebrow="Metodo Vyqur"
        title="Organizza meglio il viaggio prima di partire"
        description="L'obiettivo è aiutarti a capire costi, alternative e preparativi prima della partenza, usando strumenti semplici e leggibili."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Budget chiaro" icon="💶">
            <p>
              Riunisci trasporto, alloggio, cibo, attività ed extra in un unico
              riepilogo.
            </p>
          </InfoBox>

          <InfoBox title="Confronta le opzioni" icon="🎫">
            <p>
              In futuro potrai confrontare mezzi, prezzi e durata per trovare
              la soluzione più conveniente.
            </p>
          </InfoBox>

          <InfoBox title="Preparazione" icon="🧳">
            <p>
              Usa la checklist per arrivare alla partenza con meno cose da
              ricordare.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione Viaggi"
            items={[
              {
                question: "I costi del viaggio sono esatti?",
                answer:
                  "No. I risultati del budget sono stime basate sui dati inseriti. Prezzi reali di trasporto, alloggi e attività possono cambiare.",
              },
              {
                question: "La checklist è personalizzabile?",
                answer:
                  "Sì. Viene generata in base a durata, tipo di viaggio e clima e puoi spuntare gli elementi man mano.",
              },
              {
                question: "Il comparatore userà prezzi aggiornati?",
                answer:
                  "Quando verrà completato, dovrà usare dati aggiornati da servizi esterni per confrontare le opzioni disponibili.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}