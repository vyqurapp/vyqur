import type { Metadata } from "next";

import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";
import ToolCard from "../../components/ToolCard";
import ToolGrid from "../../components/ToolGrid";

import { lavoroTools } from "./tools";

export const metadata: Metadata = {
  title: "Strumenti e calcolatori Lavoro",
  description:
    "Calcola stipendio netto, TFR, pensione, straordinari, ferie, permessi e costo aziendale con strumenti semplici e trasparenti.",
  alternates: {
    canonical: "/lavoro",
  },
  openGraph: {
    title: "Strumenti e calcolatori Lavoro | Vyqur",
    description:
      "Strumenti pratici per capire meglio stipendio, contributi, TFR, pensione e costi del lavoro.",
    url: "/lavoro",
    type: "website",
  },
};

const strumentiPianificati = [
  {
    id: "tfr",
    titolo: "Calcolo TFR",
    descrizione:
      "Stima il TFR maturato in base a retribuzione, anzianità e rivalutazione.",
    icona: "💰",
  },
  {
    id: "pensione",
    titolo: "Pensione stimata",
    descrizione:
      "Simula in modo indicativo la pensione futura con il metodo contributivo.",
    icona: "🧓",
  },
  {
    id: "straordinari",
    titolo: "Straordinari e maggiorazioni",
    descrizione:
      "Calcola il compenso lordo per ore straordinarie, notturne e festive.",
    icona: "⏱️",
  },
  {
    id: "ferie-permessi",
    titolo: "Ferie e permessi",
    descrizione:
      "Calcola ferie residue, permessi disponibili ed equivalenza in ore e giorni.",
    icona: "🏖️",
  },
  {
    id: "costo-dipendente",
    titolo: "Costo aziendale dipendente",
    descrizione:
      "Stima il costo annuo complessivo di un dipendente partendo dalla RAL.",
    icona: "🏢",
  },
];

export default function LavoroPage() {
  const idsDisponibili = new Set(
    lavoroTools.map((strumento) => strumento.id),
  );

  const strumentiInArrivo = strumentiPianificati.filter(
    (strumento) => !idsDisponibili.has(strumento.id),
  );

  return (
    <CategoryLayout
      category="Lavoro"
      icon="💼"
      title="Strumenti per capire meglio stipendio, contributi e costi del lavoro."
      description="Calcola stipendio netto, TFR, pensione, straordinari, ferie e costo aziendale con strumenti semplici e trasparenti."
      toolCount={lavoroTools.length}
      popularLinks={[
        {
          label: "Stipendio netto",
          href: "/lavoro/stipendio",
        },
        {
          label: "Calcolo TFR",
          href: "/lavoro/tfr",
        },
      ]}
    >
      <CategorySection
        eyebrow="Strumenti Lavoro"
        title="Scegli quello che ti serve"
        description="Calcolatori e simulatori per comprendere meglio retribuzione, contributi e costi del lavoro."
      >
        <ToolGrid>
          {lavoroTools.map((strumento) => (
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

      {strumentiInArrivo.length > 0 && (
        <CategorySection
          eyebrow="Prossimamente"
          title="I prossimi strumenti della categoria Lavoro"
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
        title="Calcoli chiari per il lavoro"
        description="Quando contributi, aliquote o regole cambiano in base al caso, Vyqur lascia i dati modificabili e mostra i risultati come stime."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Retribuzione" icon="💵">
            <p>
              Comprendi meglio RAL, netto, straordinari e altri elementi della
              retribuzione.
            </p>
          </InfoBox>

          <InfoBox title="Contributi e pensione" icon="🏦">
            <p>
              Usa simulazioni trasparenti senza confonderle con conteggi
              ufficiali INPS o fiscali.
            </p>
          </InfoBox>

          <InfoBox title="Costi del lavoro" icon="📊">
            <p>
              Valuta TFR, ferie, permessi e costo aziendale con parametri
              modificabili.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione Lavoro"
            items={[
              {
                question: "I calcoli sono ufficiali?",
                answer:
                  "No. Sono simulazioni indicative. Per dati ufficiali vanno sempre verificati busta paga, CCNL, INPS, Agenzia delle Entrate o consulente competente.",
              },
              {
                question: "Le percentuali sono uguali per tutti?",
                answer:
                  "No. Contributi, maggiorazioni e altri parametri possono variare in base a contratto, settore e situazione individuale.",
              },
              {
                question: "Quanti strumenti ha la categoria Lavoro?",
                answer:
                  "La categoria Lavoro contiene 6 strumenti distinti.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}