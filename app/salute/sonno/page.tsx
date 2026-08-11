"use client";

import { useState } from "react";

import SummaryCard from "../../../components/finance/SummaryCard";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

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
  calculateSleep,
  type SleepResult,
} from "./calculator";

function formatMinutes(totalMinutes: number) {
  const rounded = Math.round(totalMinutes);
  const hours = Math.floor(rounded / 60);
  const minutes = rounded % 60;

  if (hours === 0) {
    return `${minutes} min`;
  }

  if (minutes === 0) {
    return `${hours} h`;
  }

  return `${hours} h ${minutes} min`;
}

function getStatusInfo(result: SleepResult) {
  if (result.status === "below") {
    return {
      title: "Sotto l'intervallo indicativo",
      description: `Il totale stimato è inferiore di circa ${formatMinutes(
        Math.abs(result.differenceFromMinimumMinutes)
      )} rispetto al valore minimo indicativo per la tua fascia d'età.`,
      variant: "warning" as const,
      icon: "⚠️",
    };
  }

  if (result.status === "above") {
    return {
      title: "Sopra l'intervallo indicativo",
      description:
        "Il totale stimato supera l'intervallo indicativo della tua fascia d'età. Un singolo giorno non basta per valutare la qualità del sonno.",
      variant: "info" as const,
      icon: "ℹ️",
    };
  }

  if (result.status === "minimum_met") {
    return {
      title: "Soglia minima indicativa raggiunta",
      description:
        "Il totale stimato raggiunge almeno la quantità indicativa per la tua fascia d'età.",
      variant: "success" as const,
      icon: "✅",
    };
  }

  return {
    title: "Nell'intervallo indicativo",
    description:
      "Il totale stimato rientra nell'intervallo indicativo per la tua fascia d'età.",
    variant: "success" as const,
    icon: "✅",
  };
}

const faqItems = [
  {
    question: "Il tempo trascorso a letto coincide con il tempo dormito?",
    answer:
      "Non sempre. Per questo il calcolatore sottrae il tempo necessario per addormentarsi e gli eventuali minuti di veglia durante la notte.",
  },
  {
    question: "I sonnellini contano?",
    answer:
      "Sì. Il simulatore li aggiunge al sonno notturno per ottenere una stima del sonno totale nelle 24 ore.",
  },
  {
    question: "Dormire abbastanza significa dormire bene?",
    answer:
      "Non necessariamente. La durata è solo uno degli aspetti del sonno: continuità, qualità e regolarità sono anch'esse importanti.",
  },
  {
    question: "Questo strumento può diagnosticare un disturbo del sonno?",
    answer:
      "No. È un semplice strumento orientativo e non può diagnosticare insonnia, apnea del sonno o altre condizioni.",
  },
];

export default function SonnoPage() {
  const [age, setAge] = useState("");
  const [bedtime, setBedtime] = useState("");
  const [wakeTime, setWakeTime] = useState("");
  const [sleepLatencyMinutes, setSleepLatencyMinutes] = useState("");
  const [awakeDuringNightMinutes, setAwakeDuringNightMinutes] = useState("");
  const [napMinutes, setNapMinutes] = useState("");

  const [result, setResult] = useState<SleepResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const parsedAge = numeroPositivo(age);
    const parsedLatency = numeroNonNegativo(sleepLatencyMinutes);
    const parsedAwake = numeroNonNegativo(awakeDuringNightMinutes);
    const parsedNap = numeroNonNegativo(napMinutes);

    if (parsedAge === null) {
      setError("Inserisci un'età valida.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateSleep({
        age: parsedAge,
        bedtime,
        wakeTime,
        sleepLatencyMinutes: parsedLatency,
        awakeDuringNightMinutes: parsedAwake,
        napMinutes: parsedNap,
      });

      setResult(nextResult);
      setError("");
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare la durata del sonno."
      );
      setResult(null);
    }
  }

  function reset() {
    setAge("");
    setBedtime("");
    setWakeTime("");
    setSleepLatencyMinutes("");
    setAwakeDuringNightMinutes("");
    setNapMinutes("");
    setResult(null);
    setError("");
  }

  const statusInfo = result ? getStatusInfo(result) : null;

  return (
    <ToolTemplate
      category="Salute"
      categoryHref="/salute"
      icon="😴"
      title="Calcolo durata del sonno"
      description="Stima quanto dormi nelle 24 ore partendo dagli orari, dai risvegli e dagli eventuali sonnellini."
      currentToolId="sonno"
      badge="Sonno"
      secondaryBadge="Stima"
      faqItems={faqItems}
    >
      <Alert title="Come usare il risultato" icon="ℹ️" variant="info">
        <p>
          Questo strumento confronta la durata stimata del sonno con valori
          indicativi per fascia d'età. Non valuta da solo la qualità del sonno
          e non sostituisce una valutazione sanitaria.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Inserisci i dati del sonno"
          description="Parti dagli orari abituali e aggiungi, se vuoi, i tempi di veglia e i sonnellini."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Età
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={age}
                  onChange={(event) => setAge(event.target.value)}
                  placeholder="Es. 24"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  anni
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ora in cui vai a letto
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={bedtime}
                onChange={(event) => setBedtime(event.target.value)}
                placeholder="Es. 23:00"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ora della sveglia
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={wakeTime}
                onChange={(event) => setWakeTime(event.target.value)}
                placeholder="Es. 07:00"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Tempo per addormentarti
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={sleepLatencyMinutes}
                  onChange={(event) =>
                    setSleepLatencyMinutes(event.target.value)
                  }
                  placeholder="Es. 15"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  min
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Veglia durante la notte
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={awakeDuringNightMinutes}
                  onChange={(event) =>
                    setAwakeDuringNightMinutes(event.target.value)
                  }
                  placeholder="Es. 20"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  min
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Sonnellini nelle 24 ore
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={napMinutes}
                  onChange={(event) => setNapMinutes(event.target.value)}
                  placeholder="Es. 30"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  min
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
            calculateLabel="Calcola il sonno"
          />
        </ToolFormCard>
      </div>

      {result && statusInfo && (
        <>
          <ToolResultsSection
            eyebrow="Sonno totale stimato"
            title={formatMinutes(result.totalSleep24hMinutes)}
            description={`Per la tua fascia d'età, il riferimento indicativo utilizzato è ${result.recommendationLabel}.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Tempo a letto"
                value={formatMinutes(result.timeInBedMinutes)}
                icon="🛏️"
              />

              <SummaryCard
                title="Sonno notturno"
                value={formatMinutes(result.nightSleepMinutes)}
                icon="🌙"
              />

              <SummaryCard
                title="Sonnellini"
                value={formatMinutes(
                  result.totalSleep24hMinutes - result.nightSleepMinutes
                )}
                icon="💤"
              />

              <SummaryCard
                title="Totale 24 ore"
                value={formatMinutes(result.totalSleep24hMinutes)}
                icon="⏱️"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert
                title={statusInfo.title}
                icon={statusInfo.icon}
                variant={statusInfo.variant}
              >
                <p>{statusInfo.description}</p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Come è composto il risultato
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Tempo a letto
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formatMinutes(result.timeInBedMinutes)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Intervallo tra l'orario in cui vai a letto e quello della
                  sveglia.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Sonno notturno
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formatMinutes(result.nightSleepMinutes)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Tempo a letto meno addormentamento e periodi di veglia
                  inseriti.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Riferimento per età
                </p>

                <p className="mt-3 text-2xl font-black text-blue-600">
                  {result.recommendationLabel}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  È un riferimento generale, non un obiettivo personalizzato o
                  una prescrizione.
                </p>
              </Card>
            </div>
          </section>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  A letto
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {bedtime}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Sveglia
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {wakeTime}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Età
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {age} anni
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Sonno totale
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formatMinutes(result.totalSleep24hMinutes)}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Quando parlarne con un professionista"
          icon="🩺"
          variant="warning"
        >
          <p>
            Se hai difficoltà persistenti ad addormentarti, risvegli frequenti,
            forte sonnolenza durante il giorno o altri problemi di sonno,
            questo calcolatore non è sufficiente: è meglio parlarne con un
            professionista sanitario.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}