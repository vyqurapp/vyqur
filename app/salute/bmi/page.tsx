"use client";

import { useState } from "react";

import SummaryCard from "../../../components/finance/SummaryCard";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";
import Divider from "../../../components/ui/Divider";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolResultsSection from "../../../components/tool-template/ToolResultsSection";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

import {
  formattaNumero,
} from "../../../lib/formatters";
import {
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateBmi,
  type BmiResult,
} from "./calculator";

const faqItems = [
  {
    question: "Il BMI è una diagnosi?",
    answer:
      "No. Il BMI è un indicatore generale basato su peso e altezza. Non descrive da solo composizione corporea, massa muscolare, distribuzione del grasso o stato di salute.",
  },
  {
    question: "Qual è la formula del BMI?",
    answer:
      "Si divide il peso in chilogrammi per il quadrato dell'altezza espressa in metri.",
  },
  {
    question: "Il peso forma indicato è preciso?",
    answer:
      "No. Il range mostrato deriva semplicemente dall'intervallo di BMI 18,5-24,9 ed è solo orientativo.",
  },
  {
    question: "Il BMI va bene per gli sportivi?",
    answer:
      "Può essere meno rappresentativo in persone molto muscolose, perché non distingue massa muscolare e massa grassa.",
  },
  {
    question: "Posso usare questo strumento per bambini o adolescenti?",
    answer:
      "No. Nei minori il BMI va interpretato con curve specifiche per età e sesso, quindi questo strumento è pensato per adulti.",
  },
];

function getCategoryLabel(category: BmiResult["category"]) {
  switch (category) {
    case "sottopeso":
      return "Sottopeso";
    case "normopeso":
      return "Normopeso";
    case "sovrappeso":
      return "Sovrappeso";
    case "obesita":
      return "Obesità";
  }
}

export default function BmiPage() {
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");

  const [result, setResult] = useState<BmiResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const weight = numeroPositivo(weightKg);
    const height = numeroPositivo(heightCm);

    if (weight === null) {
      setError("Inserisci un peso maggiore di zero.");
      setResult(null);
      return;
    }

    if (height === null) {
      setError("Inserisci un'altezza maggiore di zero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateBmi({
        weightKg: weight,
        heightCm: height,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il BMI."
      );
      setResult(null);
    }
  }

  function reset() {
    setWeightKg("");
    setHeightCm("");
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Salute"
      categoryHref="/salute"
      icon="⚖️"
      title="Calcola il BMI"
      description="Calcola l'indice di massa corporea e visualizza un intervallo di peso indicativo in base all'altezza."
      currentToolId="bmi"
      badge="BMI"
      secondaryBadge="Adulti"
      faqItems={faqItems}
    >
      <Alert title="Indicatore generale" icon="ℹ️" variant="info">
        <p>
          Il BMI è uno strumento di screening semplice e non sostituisce una
          valutazione medica o nutrizionale.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Inserisci i tuoi dati"
          description="Servono solo peso e altezza."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Peso
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={weightKg}
                  onChange={(event) => setWeightKg(event.target.value)}
                  placeholder="Es. 75"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-14 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  kg
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Altezza
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={heightCm}
                  onChange={(event) => setHeightCm(event.target.value)}
                  placeholder="Es. 175"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-14 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  cm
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
            calculateLabel="Calcola il BMI"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Il tuo BMI"
            title={formattaNumero(result.bmi, 1)}
            description={`Fascia indicativa: ${getCategoryLabel(
              result.category
            )}.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <SummaryCard
                title="BMI"
                value={formattaNumero(result.bmi, 1)}
                icon="⚖️"
                highlighted
              />

              <SummaryCard
                title="Fascia indicativa"
                value={getCategoryLabel(result.category)}
                icon="📊"
              />

              <SummaryCard
                title="Range peso indicativo"
                value={`${formattaNumero(
                  result.healthyWeightMin,
                  1
                )} - ${formattaNumero(
                  result.healthyWeightMax,
                  1
                )} kg`}
                icon="🎯"
              />
            </div>

            <div className="mt-6">
              <Alert title="Come leggere il risultato" icon="💡" variant="info">
                <p>
                  Per un'altezza di{" "}
                  <strong>{formattaNumero(Number(heightCm.replace(",", ".")), 0)} cm</strong>,
                  l'intervallo associato a un BMI tra 18,5 e 24,9 è circa{" "}
                  <strong>
                    {formattaNumero(result.healthyWeightMin, 1)} -{" "}
                    {formattaNumero(result.healthyWeightMax, 1)} kg
                  </strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Interpretazione rapida
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-4">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Sottopeso
                </p>
                <p className="mt-3 text-2xl font-black text-slate-950">
                  BMI &lt; 18,5
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Normopeso
                </p>
                <p className="mt-3 text-2xl font-black text-slate-950">
                  18,5 - 24,9
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Sovrappeso
                </p>
                <p className="mt-3 text-2xl font-black text-slate-950">
                  25 - 29,9
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Obesità
                </p>
                <p className="mt-3 text-2xl font-black text-slate-950">
                  BMI ≥ 30
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo BMI" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Peso
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {weightKg} kg
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Altezza
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {heightCm} cm
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  BMI
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.bmi, 1)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Fascia
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {getCategoryLabel(result.category)}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Non è una diagnosi"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il BMI non distingue massa grassa e massa muscolare e non valuta
            distribuzione del grasso, condizioni cliniche o altri fattori
            individuali. Per decisioni sulla salute serve una valutazione
            professionale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}