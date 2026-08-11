"use client";

import { useMemo, useState } from "react";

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
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateCapitalGoal,
  type CapitalGoalResult,
} from "./calculator";

type GoalScenario = {
  label: string;
  durationYears: number;
  requiredMonthlyContribution: number;
  totalInvested: number;
  estimatedGrowth: number;
};

const faqItems = [
  {
    question: "A cosa serve questo strumento?",
    answer:
      "Serve a stimare quanto dovresti versare ogni mese per raggiungere un capitale obiettivo entro una certa data, partendo da un capitale iniziale e da un rendimento annuo ipotizzato.",
  },
  {
    question: "Il rendimento inserito è garantito?",
    answer:
      "No. È soltanto un’ipotesi matematica usata per la simulazione. Gli investimenti reali possono avere rendimenti diversi e possono anche perdere valore.",
  },
  {
    question: "Posso partire senza capitale iniziale?",
    answer:
      "Sì. Puoi impostare il capitale iniziale a zero e il simulatore calcolerà il versamento mensile necessario per raggiungere l’obiettivo.",
  },
  {
    question: "Cosa succede se il capitale iniziale è già sufficiente?",
    answer:
      "Se, con il rendimento ipotizzato e la durata scelta, il capitale iniziale è già sufficiente a raggiungere l’obiettivo, il versamento mensile richiesto sarà pari a zero.",
  },
  {
    question: "Sono inclusi costi, tasse e inflazione?",
    answer:
      "No. Questa prima versione usa un modello teorico lordo. Costi, fiscalità e inflazione possono ridurre il risultato reale.",
  },
];

export default function ObiettivoCapitalePage() {
  const [targetCapital, setTargetCapital] = useState("");
  const [initialCapital, setInitialCapital] = useState("");
  const [annualReturn, setAnnualReturn] = useState("");
  const [durationYears, setDurationYears] = useState("");

  const [result, setResult] =
    useState<CapitalGoalResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const target = numeroPositivo(targetCapital);
    const initial = numeroNonNegativo(initialCapital);
    const returnRate = numeroNonNegativo(annualReturn);
    const years = numeroPositivo(durationYears);

    if (target === null) {
      setError("Inserisci un obiettivo di capitale maggiore di zero.");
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
      const nextResult = calculateCapitalGoal({
        targetCapital: target,
        initialCapital: initial,
        annualReturn: returnRate,
        durationYears: years,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare l’obiettivo."
      );
      setResult(null);
    }
  }

  function reset() {
    setTargetCapital("");
    setInitialCapital("");
    setAnnualReturn("");
    setDurationYears("");
    setResult(null);
    setError("");
  }

  const scenarios = useMemo<GoalScenario[]>(() => {
    if (!result) {
      return [];
    }

    const target = numeroNonNegativo(targetCapital);
    const initial = numeroNonNegativo(initialCapital);
    const returnRate = numeroNonNegativo(annualReturn);
    const selectedYears = numeroNonNegativo(durationYears);

    const durations = Array.from(
      new Set(
        [
          Math.max(selectedYears - 5, 1),
          selectedYears,
          Math.min(selectedYears + 5, 60),
        ].filter((years) => years > 0)
      )
    ).sort((a, b) => a - b);

    return durations.map((years) => {
      const scenarioResult = calculateCapitalGoal({
        targetCapital: target,
        initialCapital: initial,
        annualReturn: returnRate,
        durationYears: years,
      });

      return {
        label:
          years === selectedYears
            ? "Durata scelta"
            : years < selectedYears
              ? "Durata più breve"
              : "Durata più lunga",
        durationYears: years,
        requiredMonthlyContribution:
          scenarioResult.requiredMonthlyContribution,
        totalInvested: scenarioResult.totalInvested,
        estimatedGrowth: scenarioResult.estimatedGrowth,
      };
    });
  }, [
    result,
    targetCapital,
    initialCapital,
    annualReturn,
    durationYears,
  ]);

  const targetReachedWithoutContributions =
    result?.requiredMonthlyContribution === 0;

  return (
    <ToolTemplate
      category="Finanza"
      categoryHref="/finanza"
      icon="🎯"
      title="Calcola quanto versare per raggiungere il tuo obiettivo"
      description="Imposta il capitale che vuoi raggiungere e scopri quanto dovresti versare ogni mese in base a durata, capitale iniziale e rendimento ipotizzato."
      currentToolId="obiettivo-capitale"
      badge="Obiettivo capitale"
      secondaryBadge="Calcolo inverso"
      faqItems={faqItems}
    >
      <Alert title="Come funziona" icon="ℹ️" variant="info">
        <p>
          A differenza del PAC classico, qui parti dal risultato che vuoi
          ottenere. Vyqur calcola il versamento mensile teorico necessario per
          arrivare al capitale obiettivo.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Imposta il tuo obiettivo"
          description="Inserisci il capitale che vuoi raggiungere e le ipotesi della simulazione."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Capitale obiettivo"
              value={targetCapital}
              onChange={setTargetCapital}
              placeholder="Es. 100.000"
              description="La somma che vuoi raggiungere alla fine del periodo."
            />

            <CurrencyInput
              label="Capitale iniziale"
              value={initialCapital}
              onChange={setInitialCapital}
              placeholder="Es. 5.000"
              description="Puoi lasciare zero se vuoi partire soltanto con i versamenti mensili."
            />

            <PercentageInput
              label="Rendimento annuo ipotizzato"
              value={annualReturn}
              onChange={setAnnualReturn}
              placeholder="Es. 6"
              description="Rendimento medio teorico usato per il calcolo."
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
                  placeholder="Es. 15"
                  className="min-w-0 flex-1 px-4 py-4 text-lg font-semibold text-slate-950 outline-none placeholder:text-slate-500"
                />

                <span className="flex items-center border-l border-slate-300 bg-slate-100 px-4 font-black text-slate-950">
                  anni
                </span>
              </div>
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
            calculateLabel="Calcola il versamento"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Versamento mensile richiesto"
            title={formattaEuro(result.requiredMonthlyContribution)}
            description={
              targetReachedWithoutContributions
                ? "Con le ipotesi inserite, il capitale iniziale sarebbe già sufficiente a raggiungere l’obiettivo senza ulteriori versamenti."
                : `Importo mensile teorico per raggiungere ${formattaEuro(
                    result.targetCapital
                  )} in ${result.durationYears} anni.`
            }
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Obiettivo"
                value={formattaEuro(result.targetCapital)}
                icon="🎯"
                highlighted
              />

              <SummaryCard
                title="Capitale iniziale"
                value={formattaEuro(result.initialCapital)}
                icon="🏁"
              />

              <SummaryCard
                title="Totale versato"
                value={formattaEuro(result.totalContributions)}
                icon="🔁"
              />

              <SummaryCard
                title="Crescita stimata"
                value={formattaEuro(result.estimatedGrowth)}
                icon="📈"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert
                title="Analisi Vyqur"
                icon="💡"
                variant={
                  targetReachedWithoutContributions
                    ? "success"
                    : "info"
                }
              >
                {targetReachedWithoutContributions ? (
                  <p>
                    Con il capitale iniziale, il rendimento e la durata
                    impostati, non sarebbe necessario aggiungere versamenti
                    mensili per raggiungere l’obiettivo teorico.
                  </p>
                ) : (
                  <p>
                    Per puntare a{" "}
                    <strong>{formattaEuro(result.targetCapital)}</strong>,
                    dovresti investire circa{" "}
                    <strong>
                      {formattaEuro(
                        result.requiredMonthlyContribution
                      )}
                    </strong>{" "}
                    al mese. In totale verseresti circa{" "}
                    <strong>{formattaEuro(result.totalInvested)}</strong>,
                    mentre la crescita teorica contribuirebbe per circa{" "}
                    <strong>{formattaEuro(result.estimatedGrowth)}</strong>.
                  </p>
                )}
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Quanto cambia con la durata?
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Più tempo hai a disposizione, più il versamento mensile
              necessario può ridursi grazie ai versamenti distribuiti nel tempo
              e alla crescita composta.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {scenarios.map((scenario) => (
                <ScenarioCard
                  key={scenario.durationYears}
                  title={scenario.label}
                  subtitle={`${scenario.durationYears} anni`}
                  value={formattaEuro(
                    scenario.requiredMonthlyContribution
                  )}
                  badge={
                    scenario.durationYears === Number(durationYears)
                      ? "Scelta attuale"
                      : undefined
                  }
                  highlighted={
                    scenario.durationYears === Number(durationYears)
                  }
                >
                  <div className="space-y-2 text-sm text-slate-800">
                    <p>
                      Totale investito:{" "}
                      <strong>
                        {formattaEuro(scenario.totalInvested)}
                      </strong>
                    </p>

                    <p>
                      Crescita stimata:{" "}
                      <strong>
                        {formattaEuro(scenario.estimatedGrowth)}
                      </strong>
                    </p>
                  </div>
                </ScenarioCard>
              ))}
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo obiettivo" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Obiettivo
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.targetCapital)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Durata
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {result.durationYears} anni
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Rendimento ipotizzato
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(
                    numeroNonNegativo(annualReturn),
                    1
                  )}
                  %
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Versamento mensile
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(
                    result.requiredMonthlyContribution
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
            Il risultato dipende da un rendimento medio costante e non tiene
            conto automaticamente di costi, tasse, inflazione o variazioni di
            mercato. Usalo come strumento di pianificazione, non come previsione
            garantita.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}