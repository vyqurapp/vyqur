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
  calculateLeave,
  type LeaveResult,
} from "./calculator";

const faqItems = [
  {
    question: "Il calcolo sostituisce il conteggio ufficiale in busta paga?",
    answer:
      "No. È una simulazione basata sui dati inseriti. Ferie, permessi, ROL, ex festività e altri istituti possono variare in base al CCNL e alle regole aziendali.",
  },
  {
    question: "Come vengono convertite le ore di permesso in giorni?",
    answer:
      "Il simulatore calcola prima le ore medie di una giornata lavorativa dividendo le ore settimanali per i giorni lavorativi settimanali.",
  },
  {
    question: "Posso inserire ferie residue dell’anno precedente?",
    answer:
      "Sì. Puoi aggiungerle nel campo dedicato e verranno sommate alle ferie annuali.",
  },
  {
    question: "Posso usare il calcolatore anche se lavoro part-time?",
    answer:
      "Sì. Inserisci il tuo orario settimanale effettivo e il numero di giorni lavorativi a settimana.",
  },
  {
    question: "Cosa succede se ho usato più ferie di quelle disponibili?",
    answer:
      "Il risultato può diventare negativo, evidenziando un saldo teorico in deficit.",
  },
];

export default function FeriePermessiPage() {
  const [annualVacationDays, setAnnualVacationDays] = useState("");
  const [vacationDaysTaken, setVacationDaysTaken] = useState("");
  const [vacationDaysCarriedOver, setVacationDaysCarriedOver] =
    useState("");

  const [annualPermitHours, setAnnualPermitHours] = useState("");
  const [permitHoursUsed, setPermitHoursUsed] = useState("");
  const [permitHoursCarriedOver, setPermitHoursCarriedOver] =
    useState("");

  const [weeklyWorkingHours, setWeeklyWorkingHours] = useState("");
  const [workingDaysPerWeek, setWorkingDaysPerWeek] = useState("");

  const [result, setResult] = useState<LeaveResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const annualVacation = numeroNonNegativo(annualVacationDays);
    const vacationTaken = numeroNonNegativo(vacationDaysTaken);
    const vacationCarried = numeroNonNegativo(vacationDaysCarriedOver);

    const annualPermits = numeroNonNegativo(annualPermitHours);
    const permitsUsed = numeroNonNegativo(permitHoursUsed);
    const permitsCarried = numeroNonNegativo(permitHoursCarriedOver);

    const weeklyHours = numeroPositivo(weeklyWorkingHours);
    const workingDays = numeroPositivo(workingDaysPerWeek);

    if (weeklyHours === null) {
      setError("Inserisci un numero valido di ore lavorative settimanali.");
      setResult(null);
      return;
    }

    if (
      workingDays === null ||
      !Number.isInteger(workingDays) ||
      workingDays < 1 ||
      workingDays > 7
    ) {
      setError(
        "I giorni lavorativi settimanali devono essere un numero intero compreso tra 1 e 7."
      );
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateLeave({
        annualVacationDays: annualVacation,
        vacationDaysTaken: vacationTaken,
        vacationDaysCarriedOver: vacationCarried,

        annualPermitHours: annualPermits,
        permitHoursUsed: permitsUsed,
        permitHoursCarriedOver: permitsCarried,

        weeklyWorkingHours: weeklyHours,
        workingDaysPerWeek: workingDays,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare ferie e permessi."
      );
      setResult(null);
    }
  }

  function reset() {
    setAnnualVacationDays("");
    setVacationDaysTaken("");
    setVacationDaysCarriedOver("");

    setAnnualPermitHours("");
    setPermitHoursUsed("");
    setPermitHoursCarriedOver("");

    setWeeklyWorkingHours("");
    setWorkingDaysPerWeek("");

    setResult(null);
    setError("");
  }

  const hasNegativeVacation =
    result !== null && result.vacationDaysAvailable < 0;

  const hasNegativePermits =
    result !== null && result.permitHoursAvailable < 0;

  return (
    <ToolTemplate
      category="Lavoro"
      categoryHref="/lavoro"
      icon="🏖️"
      title="Calcola ferie e permessi"
      description="Stima ferie residue, permessi disponibili ed equivalenza in ore e giorni sulla base del tuo orario di lavoro."
      currentToolId="ferie-permessi"
      badge="Ferie"
      secondaryBadge="Permessi"
      faqItems={faqItems}
    >
      <Alert title="Dati contrattuali variabili" icon="ℹ️" variant="info">
        <p>
          Ferie e permessi possono cambiare in base al CCNL, all’anzianità,
          alla tipologia di contratto e alle regole aziendali. Inserisci i dati
          reali riportati nella tua busta paga o nel portale aziendale.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati di ferie e permessi"
          description="Inserisci i valori annuali, quelli già utilizzati e gli eventuali residui."
        >
          <div>
            <Divider label="Ferie" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ferie annuali
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={annualVacationDays}
                onChange={(event) =>
                  setAnnualVacationDays(event.target.value)
                }
                placeholder="Es. 26"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ferie già usate
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={vacationDaysTaken}
                onChange={(event) =>
                  setVacationDaysTaken(event.target.value)
                }
                placeholder="Es. 8"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ferie residue precedenti
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={vacationDaysCarriedOver}
                onChange={(event) =>
                  setVacationDaysCarriedOver(event.target.value)
                }
                placeholder="Es. 4"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-8">
            <Divider label="Permessi" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Permessi annuali
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={annualPermitHours}
                onChange={(event) =>
                  setAnnualPermitHours(event.target.value)
                }
                placeholder="Es. 72"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Permessi già usati
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={permitHoursUsed}
                onChange={(event) =>
                  setPermitHoursUsed(event.target.value)
                }
                placeholder="Es. 16"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Permessi residui precedenti
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={permitHoursCarriedOver}
                onChange={(event) =>
                  setPermitHoursCarriedOver(event.target.value)
                }
                placeholder="Es. 8"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-8">
            <Divider label="Orario di lavoro" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ore lavorative settimanali
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={weeklyWorkingHours}
                onChange={(event) =>
                  setWeeklyWorkingHours(event.target.value)
                }
                placeholder="Es. 40"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Giorni lavorativi a settimana
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={workingDaysPerWeek}
                onChange={(event) =>
                  setWorkingDaysPerWeek(event.target.value)
                }
                placeholder="Es. 5"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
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
            calculateLabel="Calcola ferie e permessi"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Disponibilità complessiva"
            title={`${formattaNumero(
              result.totalAvailableDaysEquivalent,
              1
            )} giorni`}
            description={`Equivalenti a circa ${formattaNumero(
              result.totalAvailableHours,
              1
            )} ore complessive.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Ferie disponibili"
                value={`${formattaNumero(
                  result.vacationDaysAvailable,
                  1
                )} giorni`}
                icon="🏖️"
                highlighted
              />

              <SummaryCard
                title="Permessi disponibili"
                value={`${formattaNumero(
                  result.permitHoursAvailable,
                  1
                )} ore`}
                icon="🕒"
              />

              <SummaryCard
                title="Permessi in giorni"
                value={`${formattaNumero(
                  result.permitDaysEquivalent,
                  1
                )} giorni`}
                icon="📅"
              />

              <SummaryCard
                title="Ore medie al giorno"
                value={`${formattaNumero(
                  result.averageDailyHours,
                  1
                )} ore`}
                icon="⏱️"
              />
            </div>

            {(hasNegativeVacation || hasNegativePermits) && (
              <div className="mt-6">
                <Alert
                  title="Saldo negativo"
                  icon="⚠️"
                  variant="warning"
                >
                  <p>
                    Almeno una delle disponibilità risulta negativa. Controlla
                    i dati inseriti oppure verifica il saldo ufficiale con la
                    tua azienda.
                  </p>
                </Alert>
              </div>
            )}
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Dettaglio disponibilità
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Il riepilogo converte ferie e permessi usando la durata media
              della tua giornata lavorativa.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Ferie residue
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaNumero(result.vacationDaysAvailable, 1)} giorni
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Circa{" "}
                  <strong>
                    {formattaNumero(result.vacationHoursAvailable, 1)} ore
                  </strong>{" "}
                  sulla base dell’orario inserito.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Permessi residui
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaNumero(result.permitHoursAvailable, 1)} ore
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Equivalenti a circa{" "}
                  <strong>
                    {formattaNumero(result.permitDaysEquivalent, 1)} giorni
                  </strong>.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale equivalente
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaNumero(
                    result.totalAvailableDaysEquivalent,
                    1
                  )}{" "}
                  giorni
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Totale di circa{" "}
                  <strong>
                    {formattaNumero(result.totalAvailableHours, 1)} ore
                  </strong>.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo ferie e permessi" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Ferie
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.vacationDaysAvailable, 1)} giorni
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Permessi
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.permitHoursAvailable, 1)} ore
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Giornata media
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.averageDailyHours, 1)} ore
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaNumero(
                    result.totalAvailableDaysEquivalent,
                    1
                  )}{" "}
                  giorni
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
            Il calcolo non distingue automaticamente ferie, ROL, ex festività,
            banca ore o altri istituti contrattuali. Usa i valori effettivi
            previsti dal tuo contratto e riportati nei documenti aziendali.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}