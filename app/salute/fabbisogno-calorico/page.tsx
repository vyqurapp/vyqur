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
  calculateCalorieNeeds,
  type ActivityLevel,
  type CalorieNeedsResult,
  type Sex,
} from "./calculator";

const activityOptions: {
  value: ActivityLevel;
  label: string;
  description: string;
}[] = [
  {
    value: "sedentary",
    label: "Sedentario",
    description: "Poca o nessuna attività fisica.",
  },
  {
    value: "light",
    label: "Leggermente attivo",
    description: "Attività leggera circa 1-3 giorni a settimana.",
  },
  {
    value: "moderate",
    label: "Moderatamente attivo",
    description: "Attività moderata circa 3-5 giorni a settimana.",
  },
  {
    value: "active",
    label: "Attivo",
    description: "Attività intensa circa 6-7 giorni a settimana.",
  },
  {
    value: "very_active",
    label: "Molto attivo",
    description: "Attività molto intensa o lavoro fisicamente impegnativo.",
  },
];

const faqItems = [
  {
    question: "Il risultato indica quante calorie devo mangiare con precisione?",
    answer:
      "No. È una stima matematica del fabbisogno energetico e può differire dal fabbisogno reale.",
  },
  {
    question: "Cos'è il metabolismo basale?",
    answer:
      "È una stima dell'energia necessaria al corpo a riposo per mantenere le funzioni vitali.",
  },
  {
    question: "Come viene stimato il mantenimento?",
    answer:
      "Il metabolismo basale viene moltiplicato per un coefficiente legato al livello di attività selezionato.",
  },
  {
    question: "Posso usare il deficit per dimagrire?",
    answer:
      "Il simulatore mostra soltanto scenari matematici. Non sostituisce una dieta personalizzata o una valutazione professionale.",
  },
  {
    question: "Il calcolatore è pensato per minorenni?",
    answer:
      "No. Questo strumento è impostato per adulti dai 18 anni in su.",
  },
];

export default function FabbisognoCaloricoPage() {
  const [sex, setSex] = useState<Sex>("male");
  const [age, setAge] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [activityLevel, setActivityLevel] =
    useState<ActivityLevel>("moderate");

  const [result, setResult] =
    useState<CalorieNeedsResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const parsedAge = numeroPositivo(age);
    const weight = numeroPositivo(weightKg);
    const height = numeroPositivo(heightCm);

    if (
      parsedAge === null ||
      !Number.isInteger(parsedAge) ||
      parsedAge < 18 ||
      parsedAge > 100
    ) {
      setError("Inserisci un'età valida compresa tra 18 e 100 anni.");
      setResult(null);
      return;
    }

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
      const nextResult = calculateCalorieNeeds({
        sex,
        age: parsedAge,
        weightKg: weight,
        heightCm: height,
        activityLevel,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile stimare il fabbisogno calorico."
      );
      setResult(null);
    }
  }

  function reset() {
    setSex("male");
    setAge("");
    setWeightKg("");
    setHeightCm("");
    setActivityLevel("moderate");
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Salute"
      categoryHref="/salute"
      icon="🔥"
      title="Calcola il fabbisogno calorico"
      description="Stima metabolismo basale e calorie giornaliere di mantenimento in base a età, peso, altezza e attività."
      currentToolId="fabbisogno-calorico"
      badge="Calorie"
      secondaryBadge="Adulti"
      faqItems={faqItems}
    >
      <Alert title="Stima orientativa" icon="ℹ️" variant="info">
        <p>
          Il risultato è una stima e non una prescrizione nutrizionale.
          Composizione corporea, metabolismo individuale e altri fattori
          possono modificare il fabbisogno reale.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Inserisci i tuoi dati"
          description="Compila i dati principali e scegli il livello di attività più vicino alla tua routine."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Sesso
              </label>

              <select
                value={sex}
                onChange={(event) =>
                  setSex(event.target.value as Sex)
                }
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-base font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                <option value="male">Uomo</option>
                <option value="female">Donna</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Età
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                placeholder="Es. 35"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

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

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-black text-slate-950">
                Livello di attività
              </label>

              <select
                value={activityLevel}
                onChange={(event) =>
                  setActivityLevel(event.target.value as ActivityLevel)
                }
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-base font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                {activityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {
                  activityOptions.find(
                    (option) => option.value === activityLevel
                  )?.description
                }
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
            calculateLabel="Calcola il fabbisogno"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Calorie di mantenimento stimate"
            title={`${formattaNumero(
              result.maintenanceCalories,
              0
            )} kcal`}
            description="Stima giornaliera basata sui dati e sul livello di attività inseriti."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Metabolismo basale"
                value={`${formattaNumero(result.bmr, 0)} kcal`}
                icon="🧬"
              />

              <SummaryCard
                title="Mantenimento"
                value={`${formattaNumero(
                  result.maintenanceCalories,
                  0
                )} kcal`}
                icon="⚖️"
                highlighted
              />

              <SummaryCard
                title="Deficit leggero"
                value={`${formattaNumero(
                  result.mildDeficitCalories,
                  0
                )} kcal`}
                icon="↘️"
              />

              <SummaryCard
                title="Surplus leggero"
                value={`${formattaNumero(
                  result.mildSurplusCalories,
                  0
                )} kcal`}
                icon="↗️"
              />
            </div>

            <div className="mt-6">
              <Alert title="Come leggere il risultato" icon="💡" variant="info">
                <p>
                  Il metabolismo basale stimato è di circa{" "}
                  <strong>{formattaNumero(result.bmr, 0)} kcal</strong>.
                  Applicando il livello di attività selezionato, il mantenimento
                  arriva a circa{" "}
                  <strong>
                    {formattaNumero(result.maintenanceCalories, 0)} kcal
                    al giorno
                  </strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Scenari calorici
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Sono semplici variazioni percentuali rispetto al mantenimento,
              non obiettivi nutrizionali personalizzati.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Deficit moderato
                </p>
                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaNumero(result.moderateDeficitCalories, 0)} kcal
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Circa il 20% sotto il mantenimento stimato.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Mantenimento
                </p>
                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaNumero(result.maintenanceCalories, 0)} kcal
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Scenario teorico di equilibrio energetico.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Surplus leggero
                </p>
                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaNumero(result.mildSurplusCalories, 0)} kcal
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Circa il 10% sopra il mantenimento stimato.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo fabbisogno" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  BMR
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.bmr, 0)} kcal
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Attività
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  × {formattaNumero(result.activityMultiplier, 3)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Deficit leggero
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.mildDeficitCalories, 0)} kcal
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Mantenimento
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaNumero(result.maintenanceCalories, 0)} kcal
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Non è una dieta"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il fabbisogno reale può variare sensibilmente. Questo strumento non
            considera condizioni cliniche, gravidanza, allattamento,
            composizione corporea o necessità nutrizionali individuali.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}