"use client";

import { useState } from "react";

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
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateImu,
  type ImuCategory,
  type ImuResult,
} from "./calculator";

const categoryOptions: {
  value: ImuCategory;
  label: string;
  description: string;
}[] = [
  {
    value: "A",
    label: "Gruppo A (escluso A/10)",
    description: "Abitazioni e immobili del gruppo A, escluso A/10.",
  },
  {
    value: "A10",
    label: "A/10",
    description: "Uffici e studi privati.",
  },
  {
    value: "B",
    label: "Gruppo B",
    description: "Collegi, scuole, ospedali e altre categorie del gruppo B.",
  },
  {
    value: "C1",
    label: "C/1",
    description: "Negozi e botteghe.",
  },
  {
    value: "C2_C6_C7",
    label: "C/2, C/6, C/7",
    description: "Magazzini, autorimesse, tettoie e categorie assimilate.",
  },
  {
    value: "C3_C4_C5",
    label: "C/3, C/4, C/5",
    description: "Laboratori, locali sportivi e stabilimenti balneari.",
  },
  {
    value: "D",
    label: "Gruppo D (escluso D/5)",
    description: "Immobili a destinazione speciale, escluso D/5.",
  },
  {
    value: "D5",
    label: "D/5",
    description: "Istituti di credito, cambio e assicurazione.",
  },
];

const faqItems = [
  {
    question: "La prima casa paga sempre l'IMU?",
    answer:
      "No. In molti casi l'abitazione principale non di lusso è esente, ma esistono eccezioni. Il simulatore lascia quindi all'utente la scelta di indicare se l'immobile è esente.",
  },
  {
    question: "Dove trovo la rendita catastale?",
    answer:
      "Puoi trovarla nella visura catastale, nell'atto di acquisto o in altri documenti catastali relativi all'immobile.",
  },
  {
    question: "Che aliquota devo inserire?",
    answer:
      "Inserisci l'aliquota stabilita dal Comune per il tuo immobile e per l'anno di riferimento. Le aliquote possono variare da Comune a Comune.",
  },
  {
    question: "Come viene calcolata la base imponibile?",
    answer:
      "Il simulatore rivaluta la rendita catastale del 5% e applica il moltiplicatore previsto per la categoria catastale selezionata.",
  },
  {
    question: "La stima sostituisce il calcolo del Comune?",
    answer:
      "No. È una simulazione indicativa. Per il pagamento effettivo vanno verificati delibere comunali, esenzioni, riduzioni e situazione catastale reale.",
  },
];

export default function ImuPage() {
  const [cadastralIncome, setCadastralIncome] = useState("");
  const [category, setCategory] = useState<ImuCategory>("A");
  const [municipalRate, setMunicipalRate] = useState("");
  const [ownershipPercentage, setOwnershipPercentage] = useState("");
  const [monthsPossessed, setMonthsPossessed] = useState("");
  const [deduction, setDeduction] = useState("");
  const [exempt, setExempt] = useState(false);

  const [result, setResult] = useState<ImuResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const income = numeroPositivo(cadastralIncome);
    const rate = numeroNonNegativo(municipalRate);
    const ownership = numeroPositivo(ownershipPercentage);
    const months = numeroPositivo(monthsPossessed);
    const deductionValue = numeroNonNegativo(deduction);

    if (income === null) {
      setError("Inserisci una rendita catastale maggiore di zero.");
      setResult(null);
      return;
    }

    if (
      ownership === null ||
      ownership <= 0 ||
      ownership > 100
    ) {
      setError("La quota di possesso deve essere compresa tra 0% e 100%.");
      setResult(null);
      return;
    }

    if (
      months === null ||
      !Number.isInteger(months) ||
      months < 1 ||
      months > 12
    ) {
      setError("I mesi di possesso devono essere un numero intero da 1 a 12.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateImu({
        cadastralIncome: income,
        category,
        municipalRate: rate,
        ownershipPercentage: ownership,
        monthsPossessed: months,
        deduction: deductionValue,
        exempt,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare l'IMU."
      );
      setResult(null);
    }
  }

  function reset() {
    setCadastralIncome("");
    setCategory("A");
    setMunicipalRate("");
    setOwnershipPercentage("");
    setMonthsPossessed("");
    setDeduction("");
    setExempt(false);
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Casa"
      categoryHref="/casa"
      icon="🏠"
      title="Calcola l'IMU"
      description="Stima l'IMU partendo da rendita catastale, categoria dell'immobile, aliquota comunale, quota e mesi di possesso."
      currentToolId="imu"
      badge="IMU"
      secondaryBadge="Casa"
      faqItems={faqItems}
    >
      <Alert title="Controlla l'aliquota del Comune" icon="ℹ️" variant="info">
        <p>
          L'aliquota IMU può cambiare in base al Comune, all'anno e alla
          tipologia di immobile. Inserisci quella effettivamente applicabile
          al tuo caso.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati dell'immobile"
          description="Inserisci i dati catastali e quelli relativi al possesso."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Rendita catastale"
              value={cadastralIncome}
              onChange={setCadastralIncome}
              placeholder="Es. 650"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Categoria catastale
              </label>

              <select
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as ImuCategory)
                }
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-base font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                {categoryOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {
                  categoryOptions.find(
                    (option) => option.value === category
                  )?.description
                }
              </p>
            </div>

            <PercentageInput
              label="Aliquota IMU comunale"
              value={municipalRate}
              onChange={setMunicipalRate}
              placeholder="Es. 1,06"
              description="Inserisci l'aliquota in percentuale."
            />

            <PercentageInput
              label="Quota di possesso"
              value={ownershipPercentage}
              onChange={setOwnershipPercentage}
              placeholder="Es. 100"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Mesi di possesso
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={monthsPossessed}
                onChange={(event) =>
                  setMonthsPossessed(event.target.value)
                }
                placeholder="Es. 12"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <CurrencyInput
              label="Detrazione"
              value={deduction}
              onChange={setDeduction}
              placeholder="Es. 200"
            />
          </div>

          <div className="mt-8">
            <Divider label="Esenzione" />
          </div>

          <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <input
              type="checkbox"
              checked={exempt}
              onChange={(event) => setExempt(event.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300"
            />

            <span>
              <span className="block font-black text-slate-950">
                Immobile esente da IMU
              </span>

              <span className="mt-1 block text-sm leading-6 text-slate-600">
                Attiva questa opzione solo se hai già verificato che l'immobile
                rientra in un caso di esenzione.
              </span>
            </span>
          </label>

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
            calculateLabel="Calcola l'IMU"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="IMU stimata"
            title={formattaEuro(result.estimatedImu)}
            description={
              exempt
                ? "L'immobile è stato indicato come esente."
                : "Stima riferita ai dati e all'aliquota che hai inserito."
            }
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Rendita rivalutata"
                value={formattaEuro(result.revaluedCadastralIncome)}
                icon="📄"
              />

              <SummaryCard
                title="Moltiplicatore"
                value={`${formattaNumero(result.multiplier, 0)}×`}
                icon="✖️"
              />

              <SummaryCard
                title="Base imponibile"
                value={formattaEuro(result.taxableBase)}
                icon="🏠"
              />

              <SummaryCard
                title="IMU stimata"
                value={formattaEuro(result.estimatedImu)}
                icon="💶"
                highlighted
              />
            </div>

            {!exempt && (
              <div className="mt-6">
                <Alert title="Analisi Vyqur" icon="💡" variant="info">
                  <p>
                    L'imposta annua teorica a pieno possesso sarebbe circa{" "}
                    <strong>{formattaEuro(result.grossAnnualTax)}</strong>.
                    Dopo quota di possesso, mesi e detrazione, la stima scende
                    a{" "}
                    <strong>{formattaEuro(result.estimatedImu)}</strong>.
                  </p>
                </Alert>
              </div>
            )}
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Come si forma il risultato
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Il riepilogo mostra i passaggi principali applicati alla base
              imponibile e alla tua quota di possesso.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Imposta annua teorica
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.grossAnnualTax)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Prima di applicare quota di possesso e mesi.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Dopo quota e periodo
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.periodAdjustedTax)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Importo proporzionato alla percentuale e ai mesi inseriti.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Detrazione applicata
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaEuro(result.deductionApplied)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Non può superare l'imposta calcolata per il periodo.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo IMU" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Base imponibile
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.taxableBase)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Quota
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {ownershipPercentage}%
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Mesi
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {monthsPossessed}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(result.estimatedImu)}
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
            Il simulatore non verifica automaticamente aliquote comunali,
            agevolazioni, riduzioni, esenzioni, casi particolari o eventuali
            regole specifiche dell'anno di imposta. Prima di pagare, confronta
            sempre il risultato con le informazioni ufficiali del Comune.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}