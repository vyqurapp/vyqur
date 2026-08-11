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
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateDailyWater,
  type HydrationResult,
} from "./calculator";

const faqItems = [
  {
    question: "Quanta acqua devo bere ogni giorno?",
    answer:
      "Non esiste una quantità unica valida per tutti. Questo strumento fornisce solo una stima orientativa basata su peso, attività fisica e clima caldo.",
  },
  {
    question: "L'acqua contenuta negli alimenti conta?",
    answer:
      "Sì. Una parte dei liquidi giornalieri può provenire anche da alimenti e altre bevande, quindi il risultato non va interpretato come un obbligo rigido di bere solo acqua.",
  },
  {
    question: "Perché aumenta con l'attività fisica?",
    answer:
      "L'attività fisica può aumentare la perdita di liquidi attraverso il sudore, quindi il simulatore aggiunge una quota orientativa.",
  },
  {
    question: "Il clima caldo aumenta il fabbisogno?",
    answer:
      "Può aumentarlo. Il simulatore aggiunge una quota indicativa quando selezioni l'opzione clima caldo.",
  },
  {
    question: "Il calcolo vale in presenza di patologie?",
    answer:
      "No. Alcune condizioni cliniche e terapie possono richiedere indicazioni specifiche sui liquidi. In questi casi serve il parere di un professionista sanitario.",
  },
];

export default function AcquaGiornalieraPage() {
  const [weightKg, setWeightKg] = useState("");
  const [exerciseMinutes, setExerciseMinutes] = useState("");
  const [hotWeather, setHotWeather] = useState(false);

  const [result, setResult] = useState<HydrationResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const weight = numeroPositivo(weightKg);
    const exercise = numeroNonNegativo(exerciseMinutes);

    if (weight === null) {
      setError("Inserisci un peso maggiore di zero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateDailyWater({
        weightKg: weight,
        exerciseMinutes: exercise,
        hotWeather,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile stimare l'acqua giornaliera."
      );
      setResult(null);
    }
  }

  function reset() {
    setWeightKg("");
    setExerciseMinutes("");
    setHotWeather(false);
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Salute"
      categoryHref="/salute"
      icon="💧"
      title="Stima l'acqua giornaliera"
      description="Calcola una quantità indicativa di liquidi giornalieri in base a peso, attività fisica e clima caldo."
      currentToolId="acqua-giornaliera"
      badge="Idratazione"
      secondaryBadge="Stima"
      faqItems={faqItems}
    >
      <Alert title="Indicazione generale" icon="ℹ️" variant="info">
        <p>
          Il risultato è una stima pratica e non una raccomandazione medica
          personalizzata.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Inserisci i tuoi dati"
          description="Compila peso, attività fisica e condizioni ambientali."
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
                Attività fisica giornaliera
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={exerciseMinutes}
                  onChange={(event) =>
                    setExerciseMinutes(event.target.value)
                  }
                  placeholder="Es. 60"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  min
                </span>
              </div>
            </div>
          </div>

          <label className="mt-8 flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <input
              type="checkbox"
              checked={hotWeather}
              onChange={(event) => setHotWeather(event.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300"
            />

            <span>
              <span className="block font-black text-slate-950">
                Clima caldo
              </span>

              <span className="mt-1 block text-sm leading-6 text-slate-600">
                Aggiunge una quota orientativa per giornate particolarmente
                calde.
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
            calculateLabel="Stima l'acqua giornaliera"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Acqua giornaliera stimata"
            title={`${formattaNumero(
              result.totalWaterLiters,
              2
            )} L`}
            description={`Circa ${formattaNumero(
              result.glasses250Ml,
              1
            )} bicchieri da 250 ml.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Quota base"
                value={`${formattaNumero(result.baseWaterMl, 0)} ml`}
                icon="💧"
              />

              <SummaryCard
                title="Extra attività"
                value={`${formattaNumero(
                  result.exerciseExtraMl,
                  0
                )} ml`}
                icon="🏃"
              />

              <SummaryCard
                title="Extra caldo"
                value={`${formattaNumero(
                  result.hotWeatherExtraMl,
                  0
                )} ml`}
                icon="☀️"
              />

              <SummaryCard
                title="Totale"
                value={`${formattaNumero(
                  result.totalWaterLiters,
                  2
                )} L`}
                icon="🥤"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert title="Come leggere il risultato" icon="💡" variant="info">
                <p>
                  La quota base stimata è di circa{" "}
                  <strong>
                    {formattaNumero(result.baseWaterMl, 0)} ml
                  </strong>
                  . Attività fisica e clima caldo aggiungono eventuali quote
                  extra fino a un totale di circa{" "}
                  <strong>
                    {formattaNumero(result.totalWaterLiters, 2)} litri
                  </strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Riepilogo idratazione
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Base
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaNumero(result.baseWaterMl / 1000, 2)} L
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Stima ottenuta dal peso inserito.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Extra
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaNumero(
                    (result.exerciseExtraMl +
                      result.hotWeatherExtraMl) /
                      1000,
                    2
                  )}{" "}
                  L
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Somma della quota attività e dell'eventuale quota caldo.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Bicchieri equivalenti
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaNumero(result.glasses250Ml, 1)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Equivalenza teorica usando bicchieri da 250 ml.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo acqua" />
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
                  Attività
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {exerciseMinutes || "0"} min
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Caldo
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {hotWeather ? "Sì" : "No"}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaNumero(result.totalWaterLiters, 2)} L
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Non è un'indicazione clinica"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Fabbisogni di liquidi possono cambiare molto in base a dieta,
            temperatura, sudorazione, gravidanza, allattamento, farmaci e
            condizioni cliniche. In presenza di esigenze mediche specifiche
            segui le indicazioni di un professionista sanitario.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}