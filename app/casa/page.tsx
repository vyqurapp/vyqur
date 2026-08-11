import type { Metadata } from "next";

import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";
import ToolCard from "../../components/ToolCard";
import ToolGrid from "../../components/ToolGrid";

import { casaTools } from "./tools";

export const metadata: Metadata = {
  title: "Strumenti e calcolatori Casa",
  description:
    "Calcola IMU, spese condominiali, consumi energetici, ristrutturazione e altri costi della casa con strumenti semplici e trasparenti.",
  alternates: {
    canonical: "/casa",
  },
  openGraph: {
    title: "Strumenti e calcolatori Casa | Vyqur",
    description:
      "Strumenti pratici per gestire imposte, spese, consumi e lavori legati alla casa.",
    url: "/casa",
    type: "website",
  },
};

const strumentiPianificati = [
  {
    id: "spese-condominiali",
    titolo: "Spese condominiali",
    descrizione:
      "Stima e ripartisci le principali spese condominiali in modo semplice.",
    icona: "🏢",
  },
  {
    id: "ristrutturazione",
    titolo: "Costo ristrutturazione",
    descrizione:
      "Stima il costo complessivo di una ristrutturazione in base a superficie e lavori.",
    icona: "🛠️",
  },
  {
    id: "consumo-energetico",
    titolo: "Consumo energetico casa",
    descrizione:
      "Stima consumi e costi energetici annuali della tua abitazione.",
    icona: "⚡",
  },
  {
    id: "affitto-vs-acquisto",
    titolo: "Affitto vs acquisto",
    descrizione:
      "Confronta il costo dell'affitto con quello dell'acquisto di una casa.",
    icona: "⚖️",
  },
  {
    id: "tinteggiatura",
    titolo: "Preventivo tinteggiatura",
    descrizione:
      "Calcola una stima dei metri quadrati e del costo per tinteggiare casa.",
    icona: "🎨",
  },
];

export default function CasaPage() {
  const idsDisponibili = new Set(
    casaTools.map((strumento) => strumento.id),
  );

  const strumentiInArrivo = strumentiPianificati.filter(
    (strumento) => !idsDisponibili.has(strumento.id),
  );

  return (
    <CategoryLayout
      category="Casa"
      icon="🏠"
      title="Strumenti pratici per gestire costi, imposte e spese della casa."
      description="Calcola IMU, costi di gestione, lavori e altre spese legate alla tua abitazione con strumenti semplici."
      toolCount={casaTools.length}
      popularLinks={[
        {
          label: "Calcolo IMU",
          href: "/casa/imu",
        },
        {
          label: "Costo ristrutturazione",
          href: "/casa/ristrutturazione",
        },
      ]}
    >
      <CategorySection
        eyebrow="Strumenti Casa"
        title="Scegli quello che ti serve"
        description="Calcolatori e simulatori per comprendere meglio imposte, consumi, lavori e costi domestici."
      >
        <ToolGrid>
          {casaTools.map((strumento) => (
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
          title="I prossimi strumenti della categoria Casa"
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
        title="Calcoli chiari per le spese di casa"
        description="Quando aliquote, tariffe o costi dipendono dal territorio o dal singolo caso, Vyqur lascia i dati modificabili invece di usare valori fissi."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Capisci le imposte" icon="🧾">
            <p>
              Parti dai dati reali dell'immobile e verifica sempre le regole
              applicabili al tuo Comune.
            </p>
          </InfoBox>

          <InfoBox title="Confronta i costi" icon="⚖️">
            <p>
              Valuta scenari diversi modificando aliquote, superfici, consumi
              e altre variabili.
            </p>
          </InfoBox>

          <InfoBox title="Evita stime ingannevoli" icon="🧠">
            <p>
              I risultati sono spiegati e presentati come stime quando non
              possono sostituire un dato ufficiale.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione Casa"
            items={[
              {
                question: "I calcoli sono validi per tutti i Comuni?",
                answer:
                  "Non sempre. Alcune imposte e tariffe dipendono dal Comune o dalla situazione dell'immobile, quindi vanno verificati i dati locali.",
              },
              {
                question: "L'IMU calcolata è definitiva?",
                answer:
                  "No. Il simulatore produce una stima sulla base dei dati inseriti. Prima del pagamento va verificata la delibera comunale e la situazione reale dell'immobile.",
              },
              {
                question: "Quanti strumenti ha la categoria Casa?",
                answer:
                  "La categoria Casa contiene 6 strumenti distinti.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}