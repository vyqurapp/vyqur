"use client";

import { useMemo, useState } from "react";

import AmortizationTable from "../../../components/finance/AmortizationTable";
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
  calculateLoan,
  type LoanResult,
} from "./calculator";

type LoanScenario = {
  label: string;
  durationMonths: number;
  monthlyPayment: number;
  totalInterest: number;
  totalPayments: number;
};

const faqItems = [
  {
    question: "Che cos’è il TAN?",
    answer:
      "Il TAN è il tasso annuo nominale applicato al capitale finanziato. Non comprende automaticamente tutte le spese accessorie.",
  },
  {
    question: "Che differenza c’è tra TAN e TAEG?",
    answer:
      "Il TAEG include anche diversi costi e commissioni e rappresenta quindi un indicatore più completo del costo effettivo del prestito.",
  },
  {
    question: "Una durata più lunga conviene?",
    answer:
      "Riduce normalmente la rata mensile, ma aumenta gli interessi complessivi. La scelta migliore dipende dalla sostenibilità della rata e dal costo totale.",
  },
  {
    question: "Le spese iniziali sono incluse?",
    answer:
      "Sì, se le inserisci nel campo dedicato. Il simulatore le aggiunge al costo complessivo del prestito.",
  },
  {
    question: "Il risultato coincide con quello della finanziaria?",
    answer:
      "Non necessariamente. Possono esserci commissioni, assicurazioni, costi periodici e arrotondamenti specifici del contratto.",
  },
];

export default function PrestitoPage() {
  const [amount, setAmount] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [durationMonths, setDurationMonths] = useState("");
  const [initialCosts, setInitialCosts] = useState("");

  const [result, setResult] = useState<LoanResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const loanAmount = numeroPositivo(amount);
    const rate = numeroNonNegativo(annualRate);
    const months = numeroPositivo(durationMonths);
    const costs = numeroNonNegativo(initialCosts);

    if (loanAmount === null) {
      setError("Inserisci un importo del prestito maggiore di zero.");
      setResult(null);
      return;
    }

    if (months === null || !Number.isInteger(months)) {
      setError("Inserisci una durata valida espressa in mesi interi.");
      setResult(null);
      return;
    }

    if (months < 6 || months > 120) {
      setError("La durata deve essere compresa tra 6 e 120 mesi.");
      setResult(null);
      return;
    }

    if (rate > 30) {
      setError("Controlla il TAN inserito: sembra superiore al 30%.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateLoan({
        amount: loanAmount,
        annualRate: rate,
        durationMonths: months,
        initialCosts: costs,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il prestito."
      );
      setResult(null);
    }
  }

  function reset() {
    setAmount("");
    setAnnualRate("");
    setDurationMonths("");
    setInitialCosts("");
    setResult(null);
    setError("");
  }

  const scenarios = useMemo<LoanScenario[]>(() => {
    if (!result) return [];

    const loanAmount = numeroNonNegativo(amount);
    const rate = numeroNonNegativo(annualRate);
    const costs = numeroNonNegativo(initialCosts);
    const selectedMonths = numeroNonNegativo(durationMonths);

    const durations = Array.from(
      new Set([
        Math.max(selectedMonths - 12, 6),
        selectedMonths,
        Math.min(selectedMonths + 12, 120),
      ].filter((months) => months > 0))
    ).sort((a, b) => a - b);

    return durations.map((months) => {
      const scenarioResult = calculateLoan({
        amount: loanAmount,
        annualRate: rate,
        durationMonths: months,
        initialCosts: costs,
      });

      return {
        label:
          months === selectedMonths
            ? "Durata scelta"
            : months < selectedMonths
              ? "Durata più breve"
              : "Durata più lunga",
        durationMonths: months,
        monthlyPayment: scenarioResult.monthlyPayment,
        totalInterest: scenarioResult.totalInterest,
        totalPayments: scenarioResult.totalPayments,
      };
    });
  }, [result, amount, annualRate, durationMonths, initialCosts]);

  return (
    <ToolTemplate
      category="Finanza"
      categoryHref="/finanza"
      icon="💳"
      title="Calcola il tuo prestito personale"
      description="Stima rata mensile, interessi, costo totale e piano di ammortamento di un prestito."
      currentToolId="prestito"
      badge="Prestito personale"
      secondaryBadge="Ammortamento"
      faqItems={faqItems}
    >
      <Alert title="Prima di iniziare" icon="ℹ️" variant="info">
        <p>
          Inserisci il <strong>TAN</strong> dell’offerta. Il calcolo non
          rappresenta automaticamente il TAEG, perché alcune spese possono
          dipendere dal contratto della finanziaria.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del prestito"
          description="Inserisci importo, TAN, durata e le eventuali spese iniziali."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Importo del prestito"
              value={amount}
              onChange={setAmount}
              placeholder="Es. 15.000"
            />

            <PercentageInput
              label="TAN annuale"
              value={annualRate}
              onChange={setAnnualRate}
              placeholder="Es. 7,5"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Durata del prestito
              </label>

              <div className="flex overflow-hidden rounded-2xl border border-slate-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                <input
                  type="text"
                  inputMode="numeric"
                  value={durationMonths}
                  onChange={(event) => setDurationMonths(event.target.value)}
                  placeholder="Es. 60"
                  className="min-w-0 flex-1 px-4 py-4 text-lg font-semibold text-slate-950 outline-none placeholder:text-slate-500"
                />

                <span className="flex items-center border-l border-slate-300 bg-slate-100 px-4 font-black text-slate-950">
                  mesi
                </span>
              </div>
            </div>

            <CurrencyInput
              label="Spese iniziali"
              value={initialCosts}
              onChange={setInitialCosts}
              placeholder="Es. 250"
              description="Istruttoria, commissioni o altre spese una tantum."
            />
          </div>

          {error && (
            <div className="mt-7">
              <Alert title="Controlla i dati inseriti" icon="⚠️" variant="danger">
                <p>{error}</p>
              </Alert>
            </div>
          )}

          <ToolActions
            onCalculate={calculate}
            onReset={reset}
            calculateLabel="Calcola il prestito"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Rata mensile stimata"
            title={formattaEuro(result.monthlyPayment)}
            description={`Importo teorico per ${durationMonths} mesi.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Capitale finanziato"
                value={formattaEuro(result.amount)}
                icon="💶"
              />
              <SummaryCard
                title="Interessi totali"
                value={formattaEuro(result.totalInterest)}
                icon="📈"
                highlighted
              />
              <SummaryCard
                title="Totale rate"
                value={formattaEuro(result.totalPayments)}
                icon="📅"
              />
              <SummaryCard
                title="Costo complessivo"
                value={formattaEuro(result.totalCost)}
                icon="💳"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Gli interessi rappresentano circa{" "}
                  <strong>{formattaPercentuale(result.interestPercentage)}</strong>{" "}
                  del capitale richiesto.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Confronto tra durate
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Una durata più lunga riduce la rata mensile, ma normalmente
              aumenta gli interessi complessivi.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {scenarios.map((scenario) => (
                <ScenarioCard
                  key={scenario.durationMonths}
                  title={scenario.label}
                  subtitle={`${scenario.durationMonths} mesi`}
                  value={formattaEuro(scenario.monthlyPayment)}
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
                      Interessi: <strong>{formattaEuro(scenario.totalInterest)}</strong>
                    </p>
                    <p>
                      Totale rate: <strong>{formattaEuro(scenario.totalPayments)}</strong>
                    </p>
                  </div>
                </ScenarioCard>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Piano di ammortamento
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Prime 12 rate con quota capitale, interessi e debito residuo.
            </p>

            <div className="mt-6">
              <AmortizationTable rows={result.amortization} maxRows={12} />
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo prestito" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Importo richiesto
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.amount)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Durata
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {durationMonths} mesi
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Spese iniziali
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.initialCosts)}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert title="Simulazione indicativa" icon="⚠️" variant="warning">
          <p>
            Il risultato è una stima basata sui dati inseriti. Prima di
            sottoscrivere un prestito confronta sempre TAEG, commissioni,
            assicurazioni facoltative e condizioni contrattuali.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}