"use client";

import { useMemo, useState } from "react";

import CurrencyInput from "../../../components/finance/CurrencyInput";
import PercentageInput from "../../../components/finance/PercentageInput";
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
  calculatePension,
  type PensionResult,
} from "./calculator";

const faqItems = [
  {
    question: "La pensione calcolata è quella ufficiale INPS?",
    answer:
      "No. È una simulazione semplificata basata sul metodo contributivo e sui parametri inseriti. La pensione effettiva dipende dalla storia contributiva reale e dalle regole applicabili al momento del pensionamento.",
  },
  {
    question: "Cos’è il montante contributivo?",
    answer:
      "È il capitale virtuale formato dai contributi accreditati nel tempo e rivalutati secondo le regole previdenziali.",
  },
  {
    question: "Cos’è il coefficiente di trasformazione?",
    answer:
      "È il coefficiente usato per trasformare il montante contributivo in pensione annua. Dipende dall’età di pensionamento e dalle regole vigenti.",
  },
  {
    question: "Perché il simulatore chiede la crescita dello stipendio?",
    answer:
      "Perché una retribuzione futura più alta può aumentare i contributi versati negli anni successivi e quindi il montante stimato.",
  },
  {
    question: "Perché il risultato è su 13 mensilità?",
    answer:
      "La stima mensile viene divisa su 13 mensilità, come avviene normalmente per le pensioni in Italia.",
  },
];

export default function PensionePage() {
  const [currentGrossSalary, setCurrentGrossSalary] = useState("");
  const [currentContributionYears, setCurrentContributionYears] =
    useState("");
  const [currentAge, setCurrentAge] = useState("");
  const [retirementAge, setRetirementAge] = useState("");
  const [contributionRate, setContributionRate] = useState("");
  const [annualSalaryGrowth, setAnnualSalaryGrowth] = useState("");
  const [annualMontanteGrowth, setAnnualMontanteGrowth] = useState("");
  const [
    transformationCoefficient,
    setTransformationCoefficient,
  ] = useState("");

  const [result, setResult] = useState<PensionResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const salary = numeroPositivo(currentGrossSalary);
    const contributionYears = numeroNonNegativo(
      currentContributionYears
    );
    const age = numeroPositivo(currentAge);
    const pensionAge = numeroPositivo(retirementAge);
    const rate = numeroNonNegativo(contributionRate);
    const salaryGrowth = numeroNonNegativo(annualSalaryGrowth);
    const montanteGrowth = numeroNonNegativo(
      annualMontanteGrowth
    );
    const coefficient = numeroPositivo(
      transformationCoefficient
    );

    if (salary === null) {
      setError("Inserisci una retribuzione annua maggiore di zero.");
      setResult(null);
      return;
    }

    if (
      age === null ||
      pensionAge === null ||
      !Number.isInteger(age) ||
      !Number.isInteger(pensionAge)
    ) {
      setError("Inserisci età attuale ed età pensionabile valide.");
      setResult(null);
      return;
    }

    if (!Number.isInteger(contributionYears)) {
      setError("Gli anni di contributi devono essere un numero intero.");
      setResult(null);
      return;
    }

    if (coefficient === null) {
      setError("Inserisci un coefficiente di trasformazione valido.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculatePension({
        currentGrossSalary: salary,
        currentContributionYears: contributionYears,
        retirementAge: pensionAge,
        currentAge: age,
        contributionRate: rate,
        annualSalaryGrowth: salaryGrowth,
        annualMontanteGrowth: montanteGrowth,
        transformationCoefficient: coefficient,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile stimare la pensione."
      );
      setResult(null);
    }
  }

  function reset() {
    setCurrentGrossSalary("");
    setCurrentContributionYears("");
    setCurrentAge("");
    setRetirementAge("");
    setContributionRate("");
    setAnnualSalaryGrowth("");
    setAnnualMontanteGrowth("");
    setTransformationCoefficient("");
    setResult(null);
    setError("");
  }

  const monthlyEquivalent = useMemo(() => {
    if (!result) {
      return null;
    }

    return {
      annual: result.estimatedAnnualPension,
      monthly: result.estimatedMonthlyPension,
    };
  }, [result]);

  return (
    <ToolTemplate
      category="Lavoro"
      categoryHref="/lavoro"
      icon="🧓"
      title="Stima la tua pensione"
      description="Simula in modo indicativo la pensione futura usando retribuzione, anni di contributi, età e parametri del metodo contributivo."
      currentToolId="pensione"
      badge="Pensione stimata"
      secondaryBadge="Metodo contributivo"
      faqItems={faqItems}
    >
      <Alert title="Simulazione previdenziale" icon="ℹ️" variant="info">
        <p>
          Questo strumento non sostituisce il calcolo INPS. Serve a capire
          l’ordine di grandezza della pensione futura usando ipotesi
          modificabili e dichiarate.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati della simulazione"
          description="Inserisci i dati principali e i parametri che vuoi usare per la stima."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Retribuzione annua lorda attuale"
              value={currentGrossSalary}
              onChange={setCurrentGrossSalary}
              placeholder="Es. 30.000"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Anni di contributi già maturati
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={currentContributionYears}
                onChange={(event) =>
                  setCurrentContributionYears(event.target.value)
                }
                placeholder="Es. 10"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Età attuale
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={currentAge}
                onChange={(event) => setCurrentAge(event.target.value)}
                placeholder="Es. 40"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Età pensionabile ipotizzata
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={retirementAge}
                onChange={(event) =>
                  setRetirementAge(event.target.value)
                }
                placeholder="Es. 67"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <PercentageInput
              label="Aliquota contributiva"
              value={contributionRate}
              onChange={setContributionRate}
              placeholder="Es. 33"
              description="Valore modificabile in base alla posizione previdenziale."
            />

            <PercentageInput
              label="Crescita annua dello stipendio"
              value={annualSalaryGrowth}
              onChange={setAnnualSalaryGrowth}
              placeholder="Es. 2"
              description="Ipotesi media usata per proiettare la retribuzione futura."
            />

            <PercentageInput
              label="Rivalutazione annua del montante"
              value={annualMontanteGrowth}
              onChange={setAnnualMontanteGrowth}
              placeholder="Es. 1,5"
              description="Ipotesi semplificata e modificabile."
            />

            <PercentageInput
              label="Coefficiente di trasformazione"
              value={transformationCoefficient}
              onChange={setTransformationCoefficient}
              placeholder="Es. 5,6"
              description="Dipende dall’età e dalle regole applicabili al pensionamento."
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
            calculateLabel="Stima la pensione"
          />
        </ToolFormCard>
      </div>

      {result && monthlyEquivalent && (
        <>
          <ToolResultsSection
            eyebrow="Pensione mensile stimata"
            title={formattaEuro(result.estimatedMonthlyPension)}
            description="Importo lordo teorico medio su 13 mensilità."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Pensione annua stimata"
                value={formattaEuro(result.estimatedAnnualPension)}
                icon="💶"
                highlighted
              />

              <SummaryCard
                title="Montante stimato"
                value={formattaEuro(result.estimatedMontante)}
                icon="🏦"
              />

              <SummaryCard
                title="Anni mancanti"
                value={`${result.yearsRemaining} anni`}
                icon="⏳"
              />

              <SummaryCard
                title="Tasso di sostituzione"
                value={formattaPercentuale(result.replacementRate)}
                icon="📊"
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Con le ipotesi inserite, il montante contributivo stimato
                  arriverebbe a circa{" "}
                  <strong>{formattaEuro(result.estimatedMontante)}</strong>.
                </p>

                <p className="mt-3">
                  La pensione annua teorica sarebbe circa{" "}
                  <strong>
                    {formattaEuro(result.estimatedAnnualPension)}
                  </strong>
                  , pari a circa{" "}
                  <strong>
                    {formattaPercentuale(result.replacementRate)}
                  </strong>{" "}
                  della retribuzione annua proiettata al pensionamento.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Cosa sta proiettando Vyqur
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Questi valori aiutano a capire da dove nasce la stima finale.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <SummaryCard
                title="Retribuzione finale proiettata"
                value={formattaEuro(result.projectedFinalSalary)}
                icon="📈"
              />

              <SummaryCard
                title="Nuovi contributi stimati"
                value={formattaEuro(result.estimatedNewContributions)}
                icon="💼"
              />

              <SummaryCard
                title="Coefficiente usato"
                value={`${formattaNumero(
                  numeroNonNegativo(transformationCoefficient),
                  2
                )}%`}
                icon="🧮"
              />
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo pensione" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Età attuale
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {currentAge} anni
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Pensionamento
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {retirementAge} anni
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Pensione annua
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(monthlyEquivalent.annual)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Pensione mensile
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(monthlyEquivalent.monthly)}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Risultato indicativo"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Carriere discontinue, periodi senza contribuzione, variazioni
            legislative, coefficienti futuri, rivalutazione reale del montante,
            gestione previdenziale e storia contributiva effettiva possono
            cambiare sensibilmente la pensione finale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}