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
  calculateTfr,
  type TfrResult,
} from "./calculator";

const faqItems = [
  {
    question: "Come viene stimato il TFR?",
    answer:
      "Il simulatore usa una formula semplificata basata sulla retribuzione annua divisa per 13,5 e aggiunge, se indicato, il TFR già maturato con una rivalutazione teorica.",
  },
  {
    question: "La RAL coincide sempre con la retribuzione utile ai fini TFR?",
    answer:
      "Non necessariamente. Alcune voci retributive possono essere incluse o escluse in base al contratto e alla loro natura.",
  },
  {
    question: "Come funziona la rivalutazione?",
    answer:
      "La quota già accantonata viene rivalutata teoricamente con un tasso pari all’1,5% più il 75% dell’inflazione inserita.",
  },
  {
    question: "Il risultato è netto?",
    answer:
      "No. È una stima lorda del TFR maturato. La tassazione effettiva viene applicata secondo regole specifiche e può differire dal risultato mostrato.",
  },
  {
    question: "Posso usare il simulatore per pochi mesi di lavoro?",
    answer:
      "Sì. Puoi inserire anni e mesi separatamente, purché il totale sia almeno un mese.",
  },
];

export default function TfrPage() {
  const [grossAnnualSalary, setGrossAnnualSalary] = useState("");
  const [yearsWorked, setYearsWorked] = useState("");
  const [monthsWorked, setMonthsWorked] = useState("");
  const [previousTfr, setPreviousTfr] = useState("");
  const [inflationRate, setInflationRate] = useState("");

  const [result, setResult] = useState<TfrResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const salary = numeroPositivo(grossAnnualSalary);
    const years = numeroNonNegativo(yearsWorked);
    const months = numeroNonNegativo(monthsWorked);
    const previous = numeroNonNegativo(previousTfr);
    const inflation = numeroNonNegativo(inflationRate);

    if (salary === null) {
      setError("Inserisci una retribuzione annua maggiore di zero.");
      setResult(null);
      return;
    }

    if (!Number.isInteger(years) || !Number.isInteger(months)) {
      setError("Anni e mesi devono essere numeri interi.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateTfr({
        grossAnnualSalary: salary,
        yearsWorked: years,
        monthsWorked: months,
        previousTfr: previous,
        inflationRate: inflation,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il TFR."
      );
      setResult(null);
    }
  }

  function reset() {
    setGrossAnnualSalary("");
    setYearsWorked("");
    setMonthsWorked("");
    setPreviousTfr("");
    setInflationRate("");
    setResult(null);
    setError("");
  }

  const yearsEquivalent = useMemo(() => {
    if (!result) return 0;

    return result.totalServiceMonths / 12;
  }, [result]);

  return (
    <ToolTemplate
      category="Lavoro"
      categoryHref="/lavoro"
      icon="💰"
      title="Calcola il TFR maturato"
      description="Stima il trattamento di fine rapporto in base a retribuzione annua, anzianità e TFR già accantonato."
      currentToolId="tfr"
      badge="TFR"
      secondaryBadge="Stima maturato"
      faqItems={faqItems}
    >
      <Alert title="Stima semplificata" icon="ℹ️" variant="info">
        <p>
          Il calcolo usa una formula standardizzata e non sostituisce il
          conteggio ufficiale del datore di lavoro o del consulente del lavoro.
          La retribuzione utile ai fini TFR può differire dalla semplice RAL.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del TFR"
          description="Inserisci retribuzione, anzianità e, se lo conosci, il TFR già maturato."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Retribuzione annua utile"
              value={grossAnnualSalary}
              onChange={setGrossAnnualSalary}
              placeholder="Es. 30.000"
              description="Usa la RAL come stima se non conosci la retribuzione utile ai fini TFR."
            />

            <CurrencyInput
              label="TFR già maturato"
              value={previousTfr}
              onChange={setPreviousTfr}
              placeholder="Es. 5.000"
              description="Facoltativo: inseriscilo se vuoi includere la rivalutazione."
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Anni lavorati
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={yearsWorked}
                onChange={(event) => setYearsWorked(event.target.value)}
                placeholder="Es. 5"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Mesi aggiuntivi
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={monthsWorked}
                onChange={(event) => setMonthsWorked(event.target.value)}
                placeholder="Es. 6"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <PercentageInput
              label="Inflazione per la rivalutazione"
              value={inflationRate}
              onChange={setInflationRate}
              placeholder="Es. 2"
              description="Serve solo per stimare la rivalutazione del TFR già accantonato."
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
            calculateLabel="Calcola il TFR"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="TFR stimato"
            title={formattaEuro(result.estimatedTfr)}
            description={`Stima lorda su circa ${formattaNumero(
              yearsEquivalent,
              1
            )} anni di anzianità complessiva.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Quota TFR annua"
                value={formattaEuro(result.annualTfr)}
                icon="📅"
              />

              <SummaryCard
                title="Quota maturata nel periodo"
                value={formattaEuro(result.currentPeriodTfr)}
                icon="💼"
                highlighted
              />

              <SummaryCard
                title="TFR precedente"
                value={formattaEuro(result.previousTfr)}
                icon="🏦"
              />

              <SummaryCard
                title="Rivalutazione stimata"
                value={formattaEuro(result.previousTfrRevaluation)}
                icon="📈"
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Con una retribuzione annua utile di{" "}
                  <strong>{formattaEuro(result.grossAnnualSalary)}</strong>,
                  la quota TFR teorica annua è circa{" "}
                  <strong>{formattaEuro(result.annualTfr)}</strong>.
                </p>

                {result.previousTfr > 0 && (
                  <p className="mt-3">
                    Sul TFR già accantonato è stata applicata una rivalutazione
                    teorica del{" "}
                    <strong>
                      {formattaPercentuale(result.revaluationRate)}
                    </strong>
                    .
                  </p>
                )}
              </Alert>
            </div>
          </ToolResultsSection>

          <div className="mt-8">
            <Divider label="Riepilogo TFR" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Anzianità
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(yearsEquivalent, 1)} anni
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Quota nel periodo
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.currentPeriodTfr)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Rivalutazione
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.previousTfrRevaluation)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale stimato
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(result.estimatedTfr)}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
          Guida al calcolo del TFR
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          Come calcolare il TFR maturato
        </h2>

        <div className="mt-5 space-y-4 leading-8 text-slate-800">
          <p>
            Il <strong>calcolo del TFR</strong> permette di stimare il trattamento
            di fine rapporto maturato durante il periodo di lavoro. Il simulatore
            Vyqur parte dalla retribuzione annua utile e dall'anzianità indicata
            per stimare la quota di TFR maturata nel tempo.
          </p>

          <p>
            Se conosci già il <strong>TFR maturato</strong>, puoi inserirlo per
            includere anche una stima della rivalutazione. Il risultato mostra
            separatamente la quota teorica annua, quella maturata nel periodo,
            il TFR precedente e la rivalutazione stimata.
          </p>

          <h3 className="pt-2 text-xl font-black text-slate-950">
            Come funziona la rivalutazione del TFR
          </h3>

          <p>
            Nel simulatore la quota già accantonata viene rivalutata in modo
            teorico usando il tasso previsto dal modello di calcolo e il valore
            dell'inflazione inserito. Il risultato è una stima lorda: la
            tassazione effettiva del TFR segue regole specifiche e il valore
            ufficiale può differire.
          </p>
        </div>
      </section>

      <div className="mt-8">
        <Alert
          title="Risultato indicativo"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il TFR effettivo dipende dalle voci retributive utili, dal contratto,
            dagli accantonamenti reali e dalla tassazione applicabile. Verifica
            sempre il dato ufficiale in busta paga o con il datore di lavoro.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}