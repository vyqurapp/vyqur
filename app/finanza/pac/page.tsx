"use client";

import { useMemo, useState } from "react";

import ChartCard from "../../../components/finance/ChartCard";
import CurrencyInput from "../../../components/finance/CurrencyInput";
import PercentageInput from "../../../components/finance/PercentageInput";
import ScenarioCard from "../../../components/finance/ScenarioCard";
import SummaryCard from "../../../components/finance/SummaryCard";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";
import Divider from "../../../components/ui/Divider";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolResultsSection from "../../../components/tool-template/ToolResultsSection";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

import {
  formattaEuro,
  formattaNumero,
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculatePac,
  type PacResult,
} from "./calculator";

type ContributionFrequency = "monthly" | "annual";

type PacScenario = {
  label: string;
  annualReturn: number;
  finalCapital: number;
  totalInterest: number;
};

const faqItems = [
  {
    question: "Che cos’è un PAC?",
    answer:
      "Un Piano di Accumulo permette di investire somme periodiche nel tempo. Il simulatore mostra come potrebbe crescere il capitale ipotizzando un rendimento medio costante.",
  },
  {
    question: "Il rendimento inserito è garantito?",
    answer:
      "No. È soltanto un’ipotesi di simulazione. Gli investimenti reali possono avere rendimenti diversi e possono anche perdere valore.",
  },
  {
    question: "Sono incluse tasse e commissioni?",
    answer:
      "No. Questa versione mostra una simulazione lorda teorica. Costi del prodotto, commissioni, fiscalità e inflazione possono ridurre il risultato reale.",
  },
  {
    question: "Meglio versare ogni mese o una volta l’anno?",
    answer:
      "A parità di somma complessiva, versare prima può lasciare più tempo al capitale per maturare rendimenti. La scelta pratica dipende però dal proprio flusso di risparmio.",
  },
  {
    question: "Perché la durata è così importante?",
    answer:
      "Più a lungo il capitale rimane investito, più tempo hanno gli interessi maturati per produrre a loro volta nuovi rendimenti.",
  },
];

export default function PacPage() {
  const [initialCapital, setInitialCapital] = useState("");
  const [periodicContribution, setPeriodicContribution] = useState("");
  const [annualReturn, setAnnualReturn] = useState("");
  const [durationYears, setDurationYears] = useState("");
  const [contributionFrequency, setContributionFrequency] =
    useState<ContributionFrequency>("monthly");

  const [result, setResult] = useState<PacResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const initial = numeroNonNegativo(initialCapital);
    const contribution = numeroNonNegativo(periodicContribution);
    const returnRate = numeroNonNegativo(annualReturn);
    const years = numeroPositivo(durationYears);

    if (initial === 0 && contribution === 0) {
      setError(
        "Inserisci almeno un capitale iniziale oppure un versamento periodico."
      );
      setResult(null);
      return;
    }

    if (years === null || !Number.isInteger(years)) {
      setError("Inserisci una durata valida espressa in anni interi.");
      setResult(null);
      return;
    }

    if (years < 1 || years > 60) {
      setError("La durata deve essere compresa tra 1 e 60 anni.");
      setResult(null);
      return;
    }

    if (returnRate > 50) {
      setError(
        "Controlla il rendimento inserito: sembra superiore al 50% annuo."
      );
      setResult(null);
      return;
    }

    try {
      const nextResult = calculatePac({
        initialCapital: initial,
        periodicContribution: contribution,
        annualReturn: returnRate,
        durationYears: years,
        contributionFrequency,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il PAC."
      );
      setResult(null);
    }
  }

  function reset() {
    setInitialCapital("");
    setPeriodicContribution("");
    setAnnualReturn("");
    setDurationYears("");
    setContributionFrequency("monthly");
    setResult(null);
    setError("");
  }

  const scenarios = useMemo<PacScenario[]>(() => {
    if (!result) {
      return [];
    }

    const initial = numeroNonNegativo(initialCapital);
    const contribution = numeroNonNegativo(periodicContribution);
    const years = numeroNonNegativo(durationYears);
    const baseReturn = numeroNonNegativo(annualReturn);

    const returns = [
      Math.max(baseReturn - 2, 0),
      baseReturn,
      baseReturn + 2,
    ];

    return returns.map((returnRate, index) => {
      const scenarioResult = calculatePac({
        initialCapital: initial,
        periodicContribution: contribution,
        annualReturn: returnRate,
        durationYears: years,
        contributionFrequency,
      });

      return {
        label:
          index === 0
            ? "Scenario prudente"
            : index === 1
              ? "Scenario inserito"
              : "Scenario favorevole",
        annualReturn: returnRate,
        finalCapital: scenarioResult.finalCapital,
        totalInterest: scenarioResult.totalInterest,
      };
    });
  }, [
    result,
    initialCapital,
    periodicContribution,
    annualReturn,
    durationYears,
    contributionFrequency,
  ]);

  const maxChartValue = useMemo(() => {
    if (!result || result.annualRows.length === 0) {
      return 1;
    }

    return Math.max(
      ...result.annualRows.map((row) => row.finalValue),
      1
    );
  }, [result]);

  return (
    <ToolTemplate
      category="Finanza"
      categoryHref="/finanza"
      icon="💶"
      title="Simula il tuo Piano di Accumulo"
      description="Calcola quanto potrebbe crescere un PAC nel tempo grazie a versamenti periodici e rendimento composto."
      currentToolId="pac"
      badge="Piano di Accumulo"
      secondaryBadge="Simulazione investimenti"
      faqItems={faqItems}
    >
      <Alert title="Prima di iniziare" icon="ℹ️" variant="info">
        <p>
          Il PAC viene simulato utilizzando un rendimento annuo costante.
          Nella realtà i mercati oscillano e il valore dell’investimento può
          salire o scendere nel tempo.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Imposta il tuo PAC"
          description="Inserisci capitale iniziale, versamento periodico, rendimento ipotizzato e durata."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Capitale iniziale"
              value={initialCapital}
              onChange={setInitialCapital}
              placeholder="Es. 5.000"
              description="Facoltativo: puoi iniziare anche soltanto con i versamenti periodici."
            />

            <CurrencyInput
              label="Versamento periodico"
              value={periodicContribution}
              onChange={setPeriodicContribution}
              placeholder="Es. 150"
              description={
                contributionFrequency === "monthly"
                  ? "Importo versato ogni mese."
                  : "Importo versato una volta all’anno."
              }
            />

            <PercentageInput
              label="Rendimento annuo ipotizzato"
              value={annualReturn}
              onChange={setAnnualReturn}
              placeholder="Es. 6"
              description="Rendimento medio teorico usato per la simulazione."
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Durata
              </label>

              <div className="flex overflow-hidden rounded-2xl border border-slate-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                <input
                  type="text"
                  inputMode="numeric"
                  value={durationYears}
                  onChange={(event) =>
                    setDurationYears(event.target.value)
                  }
                  placeholder="Es. 20"
                  className="min-w-0 flex-1 px-4 py-4 text-lg font-semibold text-slate-950 outline-none placeholder:text-slate-500"
                />

                <span className="flex items-center border-l border-slate-300 bg-slate-100 px-4 font-black text-slate-950">
                  anni
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Frequenza dei versamenti
              </label>

              <select
                value={contributionFrequency}
                onChange={(event) =>
                  setContributionFrequency(
                    event.target.value as ContributionFrequency
                  )
                }
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                <option value="monthly">Mensile</option>
                <option value="annual">Annuale</option>
              </select>

              <p className="mt-2 text-sm leading-6 text-slate-700">
                Scegli ogni quanto vuoi simulare il versamento.
              </p>
            </div>
          </div>

          {error && (
            <div className="mt-7">
              <Alert
                title="Controlla i dati inseriti"
                icon="⚠️"
                variant="danger"
              >
                <p>{error}</p>
              </Alert>
            </div>
          )}

          <ToolActions
            onCalculate={calculate}
            onReset={reset}
            calculateLabel="Calcola il PAC"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Capitale finale stimato"
            title={formattaEuro(result.finalCapital)}
            description={`Valore teorico dopo ${durationYears} anni, sulla base delle ipotesi inserite.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Totale investito"
                value={formattaEuro(result.totalInvested)}
                icon="💶"
              />

              <SummaryCard
                title="Versamenti periodici"
                value={formattaEuro(result.totalContributions)}
                icon="🔁"
              />

              <SummaryCard
                title="Rendimento maturato"
                value={formattaEuro(result.totalInterest)}
                icon="📈"
                highlighted
              />

              <SummaryCard
                title="Crescita sul versato"
                value={formattaPercentuale(result.growthPercentage)}
                icon="📊"
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  In questo scenario avresti investito complessivamente{" "}
                  <strong>{formattaEuro(result.totalInvested)}</strong> e il
                  rendimento teorico aggiungerebbe circa{" "}
                  <strong>{formattaEuro(result.totalInterest)}</strong>.
                </p>

                {Number(durationYears) >= 15 && (
                  <p className="mt-3">
                    Con una durata lunga, una quota crescente del risultato può
                    derivare dall’effetto composto dei rendimenti già maturati.
                  </p>
                )}
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Confronto tra scenari
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Guarda come cambia il capitale finale con un rendimento annuo
              inferiore o superiore di 2 punti percentuali.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {scenarios.map((scenario, index) => (
                <ScenarioCard
                  key={`${scenario.label}-${scenario.annualReturn}`}
                  title={scenario.label}
                  subtitle={`Rendimento ${formattaNumero(
                    scenario.annualReturn,
                    1
                  )}% annuo`}
                  value={formattaEuro(scenario.finalCapital)}
                  badge={index === 1 ? "Scenario attuale" : undefined}
                  highlighted={index === 1}
                >
                  <p className="text-sm text-slate-800">
                    Rendimento maturato:{" "}
                    <strong>
                      {formattaEuro(scenario.totalInterest)}
                    </strong>
                  </p>
                </ScenarioCard>
              ))}
            </div>
          </section>

          <div className="mt-8">
            <ChartCard
              title="Crescita anno per anno"
              description="Ogni barra mostra il valore stimato del PAC alla fine dell’anno."
              footer={
                <p>
                  Il grafico è una simulazione teorica basata su rendimento
                  costante e versamenti regolari.
                </p>
              }
            >
              <div className="space-y-4">
                {result.annualRows.map((row) => {
                  const width = Math.max(
                    (row.finalValue / maxChartValue) * 100,
                    2
                  );

                  return (
                    <div
                      key={row.year}
                      className="grid gap-2 sm:grid-cols-[90px_1fr_140px] sm:items-center"
                    >
                      <p className="text-sm font-black text-slate-700">
                        Anno {row.year}
                      </p>

                      <div className="h-8 overflow-hidden rounded-xl bg-slate-100">
                        <div
                          className="flex h-full items-center rounded-xl bg-blue-600 px-3"
                          style={{ width: `${width}%` }}
                        >
                          {width > 28 && (
                            <span className="text-xs font-black text-white">
                              {formattaEuro(row.finalValue)}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-sm font-black text-slate-950 sm:text-right">
                        {formattaEuro(row.finalValue)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </ChartCard>
          </div>

          <section className="mt-8">
            <div>
              <h2 className="text-2xl font-black text-slate-950">
                Andamento annuale
              </h2>

              <p className="mt-3 leading-7 text-slate-800">
                Confronta quanto hai investito con il valore teorico maturato
                anno dopo anno.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
              <table className="min-w-full border-collapse">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="border-b border-slate-200 px-5 py-4 text-left text-sm font-black text-slate-950">
                      Anno
                    </th>
                    <th className="border-b border-slate-200 px-5 py-4 text-right text-sm font-black text-slate-950">
                      Capitale investito
                    </th>
                    <th className="border-b border-slate-200 px-5 py-4 text-right text-sm font-black text-slate-950">
                      Rendimento maturato
                    </th>
                    <th className="border-b border-slate-200 px-5 py-4 text-right text-sm font-black text-slate-950">
                      Valore finale
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {result.annualRows.map((row) => (
                    <tr
                      key={row.year}
                      className="border-b border-slate-100 last:border-b-0"
                    >
                      <td className="px-5 py-4 font-black text-slate-950">
                        {row.year}
                      </td>
                      <td className="px-5 py-4 text-right font-semibold text-slate-800">
                        {formattaEuro(row.investedCapital)}
                      </td>
                      <td className="px-5 py-4 text-right font-semibold text-slate-800">
                        {formattaEuro(row.interestEarned)}
                      </td>
                      <td className="px-5 py-4 text-right font-black text-slate-950">
                        {formattaEuro(row.finalValue)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo PAC" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Capitale iniziale
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(numeroNonNegativo(initialCapital))}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Versamento
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(
                    numeroNonNegativo(periodicContribution)
                  )}
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {contributionFrequency === "monthly"
                    ? "al mese"
                    : "all’anno"}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Rendimento ipotizzato
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaPercentuale(
                    numeroNonNegativo(annualReturn)
                  )}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Simulazione indicativa"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il risultato non costituisce una previsione né una promessa di
            rendimento. Costi, fiscalità, inflazione e oscillazioni dei mercati
            possono modificare sensibilmente il valore finale reale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}