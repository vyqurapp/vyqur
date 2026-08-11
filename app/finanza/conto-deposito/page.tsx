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
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateDeposit,
  type DepositResult,
} from "./calculator";

type DepositScenario = {
  label: string;
  durationMonths: number;
  netInterest: number;
  finalCapital: number;
  netReturnPercentage: number;
};

const faqItems = [
  {
    question: "Che cos’è un conto deposito?",
    answer:
      "È un prodotto bancario pensato per remunerare somme depositate, spesso con un tasso definito e, in alcuni casi, con vincoli temporali.",
  },
  {
    question: "Qual è la differenza tra rendimento lordo e netto?",
    answer:
      "Il rendimento lordo è calcolato prima di imposte e altri costi. Il rendimento netto tiene conto delle voci fiscali e dell’imposta di bollo inserite nella simulazione.",
  },
  {
    question: "Il tasso rimane sempre uguale?",
    answer:
      "Dipende dal prodotto. Alcuni conti deposito prevedono un tasso fisso per il periodo scelto, altri condizioni promozionali o variabili.",
  },
  {
    question: "Posso modificare tassazione e bollo?",
    answer:
      "Sì. Il simulatore lascia modificabili entrambe le percentuali, così puoi adattare il calcolo alle condizioni che vuoi analizzare.",
  },
  {
    question: "Il risultato coincide con quello della banca?",
    answer:
      "Non necessariamente. La banca può applicare regole di maturazione, arrotondamenti, promozioni, costi o tempistiche diverse da quelle della simulazione.",
  },
];

export default function ContoDepositoPage() {
  const [initialCapital, setInitialCapital] = useState("");
  const [annualGrossRate, setAnnualGrossRate] = useState("");
  const [durationMonths, setDurationMonths] = useState("");
  const [taxRate, setTaxRate] = useState("26");
  const [stampDutyRate, setStampDutyRate] = useState("0,2");

  const [result, setResult] = useState<DepositResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const capital = numeroPositivo(initialCapital);
    const grossRate = numeroNonNegativo(annualGrossRate);
    const months = numeroPositivo(durationMonths);
    const tax = numeroNonNegativo(taxRate);
    const stampDuty = numeroNonNegativo(stampDutyRate);

    if (capital === null) {
      setError("Inserisci un capitale iniziale maggiore di zero.");
      setResult(null);
      return;
    }

    if (months === null || !Number.isInteger(months)) {
      setError("Inserisci una durata valida espressa in mesi interi.");
      setResult(null);
      return;
    }

    if (months < 1 || months > 120) {
      setError("La durata deve essere compresa tra 1 e 120 mesi.");
      setResult(null);
      return;
    }

    if (grossRate > 30) {
      setError(
        "Controlla il tasso lordo inserito: sembra superiore al 30% annuo."
      );
      setResult(null);
      return;
    }

    if (tax > 100 || stampDuty > 100) {
      setError(
        "Tassazione e imposta di bollo devono essere comprese tra 0% e 100%."
      );
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateDeposit({
        initialCapital: capital,
        annualGrossRate: grossRate,
        durationMonths: months,
        taxRate: tax,
        stampDutyRate: stampDuty,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il conto deposito."
      );
      setResult(null);
    }
  }

  function reset() {
    setInitialCapital("");
    setAnnualGrossRate("");
    setDurationMonths("");
    setTaxRate("26");
    setStampDutyRate("0,2");
    setResult(null);
    setError("");
  }

  const scenarios = useMemo<DepositScenario[]>(() => {
    if (!result) {
      return [];
    }

    const capital = numeroNonNegativo(initialCapital);
    const grossRate = numeroNonNegativo(annualGrossRate);
    const tax = numeroNonNegativo(taxRate);
    const stampDuty = numeroNonNegativo(stampDutyRate);
    const selectedMonths = numeroNonNegativo(durationMonths);

    const durations = Array.from(
      new Set(
        [
          Math.max(selectedMonths - 12, 1),
          selectedMonths,
          Math.min(selectedMonths + 12, 120),
        ].filter((months) => months > 0)
      )
    ).sort((a, b) => a - b);

    return durations.map((months) => {
      const scenarioResult = calculateDeposit({
        initialCapital: capital,
        annualGrossRate: grossRate,
        durationMonths: months,
        taxRate: tax,
        stampDutyRate: stampDuty,
      });

      return {
        label:
          months === selectedMonths
            ? "Durata scelta"
            : months < selectedMonths
              ? "Durata più breve"
              : "Durata più lunga",
        durationMonths: months,
        netInterest: scenarioResult.netInterest,
        finalCapital: scenarioResult.finalCapital,
        netReturnPercentage: scenarioResult.netReturnPercentage,
      };
    });
  }, [
    result,
    initialCapital,
    annualGrossRate,
    durationMonths,
    taxRate,
    stampDutyRate,
  ]);

  return (
    <ToolTemplate
      category="Finanza"
      categoryHref="/finanza"
      icon="🏧"
      title="Calcola il rendimento di un conto deposito"
      description="Stima interessi lordi e netti, imposte, bollo e capitale finale del tuo conto deposito."
      currentToolId="conto-deposito"
      badge="Conto deposito"
      secondaryBadge="Rendimento netto"
      faqItems={faqItems}
    >
      <Alert title="Prima di iniziare" icon="ℹ️" variant="info">
        <p>
          Inserisci il tasso lordo annuo e le percentuali fiscali che vuoi
          utilizzare nella simulazione. Le condizioni reali possono variare da
          banca a banca.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del conto deposito"
          description="Inserisci capitale, tasso, durata e le percentuali da usare per il calcolo netto."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Capitale depositato"
              value={initialCapital}
              onChange={setInitialCapital}
              placeholder="Es. 20.000"
            />

            <PercentageInput
              label="Tasso lordo annuo"
              value={annualGrossRate}
              onChange={setAnnualGrossRate}
              placeholder="Es. 3,5"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Durata
              </label>

              <div className="flex overflow-hidden rounded-2xl border border-slate-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                <input
                  type="text"
                  inputMode="numeric"
                  value={durationMonths}
                  onChange={(event) =>
                    setDurationMonths(event.target.value)
                  }
                  placeholder="Es. 24"
                  className="min-w-0 flex-1 px-4 py-4 text-lg font-semibold text-slate-950 outline-none placeholder:text-slate-500"
                />

                <span className="flex items-center border-l border-slate-300 bg-slate-100 px-4 font-black text-slate-950">
                  mesi
                </span>
              </div>
            </div>

            <PercentageInput
              label="Tassazione sugli interessi"
              value={taxRate}
              onChange={setTaxRate}
              placeholder="Es. 26"
              description="Valore modificabile per adattare la simulazione."
            />

            <PercentageInput
              label="Imposta di bollo annua"
              value={stampDutyRate}
              onChange={setStampDutyRate}
              placeholder="Es. 0,2"
              description="Valore modificabile per adattare la simulazione."
            />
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
            calculateLabel="Calcola il rendimento"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Capitale finale stimato"
            title={formattaEuro(result.finalCapital)}
            description={`Valore stimato dopo ${durationMonths} mesi.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Interessi lordi"
                value={formattaEuro(result.grossInterest)}
                icon="📈"
              />

              <SummaryCard
                title="Tasse sugli interessi"
                value={formattaEuro(result.taxOnInterest)}
                icon="🧾"
              />

              <SummaryCard
                title="Imposta di bollo"
                value={formattaEuro(result.stampDuty)}
                icon="🏦"
              />

              <SummaryCard
                title="Interessi netti"
                value={formattaEuro(result.netInterest)}
                icon="💶"
                highlighted
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Il rendimento lordo complessivo è circa{" "}
                  <strong>
                    {formattaPercentuale(
                      result.grossReturnPercentage
                    )}
                  </strong>
                  , mentre quello netto stimato scende a{" "}
                  <strong>
                    {formattaPercentuale(
                      result.netReturnPercentage
                    )}
                  </strong>
                  .
                </p>
              </Alert>

              <Alert
                title="Quanto incidono tasse e bollo"
                icon="🧮"
                variant="warning"
              >
                <p>
                  Tra tassazione e bollo vengono sottratti circa{" "}
                  <strong>
                    {formattaEuro(
                      result.taxOnInterest + result.stampDuty
                    )}
                  </strong>{" "}
                  dal rendimento lordo stimato.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Confronto tra durate
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Confronta come cambia il rendimento netto mantenendo invariati
              capitale e tasso.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {scenarios.map((scenario) => (
                <ScenarioCard
                  key={scenario.durationMonths}
                  title={scenario.label}
                  subtitle={`${scenario.durationMonths} mesi`}
                  value={formattaEuro(scenario.finalCapital)}
                  badge={
                    scenario.durationMonths === Number(durationMonths)
                      ? "Scelta attuale"
                      : undefined
                  }
                  highlighted={
                    scenario.durationMonths === Number(durationMonths)
                  }
                >
                  <div className="space-y-2 text-sm text-slate-800">
                    <p>
                      Interessi netti:{" "}
                      <strong>
                        {formattaEuro(scenario.netInterest)}
                      </strong>
                    </p>

                    <p>
                      Rendimento netto:{" "}
                      <strong>
                        {formattaPercentuale(
                          scenario.netReturnPercentage
                        )}
                      </strong>
                    </p>
                  </div>
                </ScenarioCard>
              ))}
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo conto deposito" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Capitale iniziale
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.initialCapital)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Rendimento lordo
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaPercentuale(
                    result.grossReturnPercentage
                  )}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Rendimento netto
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaPercentuale(
                    result.netReturnPercentage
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
            Il calcolo è semplificato e usa le percentuali inserite
            dall’utente. Verifica sempre condizioni economiche, modalità di
            maturazione degli interessi, vincoli e documentazione ufficiale
            della banca.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}