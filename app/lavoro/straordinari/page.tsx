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
  calculateOvertime,
  type OvertimeResult,
} from "./calculator";

const faqItems = [
  {
    question: "Le maggiorazioni sono uguali per tutti?",
    answer:
      "No. Le percentuali possono cambiare in base al CCNL, al livello, al tipo di turno e alle regole aziendali. Per questo il simulatore le lascia modificabili.",
  },
  {
    question: "Il risultato è lordo o netto?",
    answer:
      "Il risultato è lordo. Il netto effettivo dipende da contributi, imposte e altre voci della busta paga.",
  },
  {
    question: "Come viene calcolata la paga oraria?",
    answer:
      "Il simulatore divide lo stipendio lordo mensile per le ore lavorative mensili inserite.",
  },
  {
    question: "Posso calcolare solo una tipologia di ore extra?",
    answer:
      "Sì. Puoi compilare soltanto straordinario, notturno o festivo e lasciare a zero le altre voci.",
  },
  {
    question: "Posso usare percentuali diverse da quelle del mio contratto?",
    answer:
      "Sì, ma il risultato avrebbe solo valore di simulazione. Per un calcolo realistico inserisci le percentuali previste dal tuo CCNL o dalla tua azienda.",
  },
];

export default function StraordinariPage() {
  const [grossMonthlySalary, setGrossMonthlySalary] = useState("");
  const [monthlyWorkingHours, setMonthlyWorkingHours] = useState("");

  const [overtimeHours, setOvertimeHours] = useState("");
  const [overtimeIncrease, setOvertimeIncrease] = useState("");

  const [nightHours, setNightHours] = useState("");
  const [nightIncrease, setNightIncrease] = useState("");

  const [holidayHours, setHolidayHours] = useState("");
  const [holidayIncrease, setHolidayIncrease] = useState("");

  const [result, setResult] = useState<OvertimeResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const salary = numeroPositivo(grossMonthlySalary);
    const monthlyHours = numeroPositivo(monthlyWorkingHours);

    const overtime = numeroNonNegativo(overtimeHours);
    const overtimeBonus = numeroNonNegativo(overtimeIncrease);

    const night = numeroNonNegativo(nightHours);
    const nightBonus = numeroNonNegativo(nightIncrease);

    const holiday = numeroNonNegativo(holidayHours);
    const holidayBonus = numeroNonNegativo(holidayIncrease);

    if (salary === null) {
      setError("Inserisci uno stipendio lordo mensile maggiore di zero.");
      setResult(null);
      return;
    }

    if (monthlyHours === null) {
      setError("Inserisci un numero valido di ore lavorative mensili.");
      setResult(null);
      return;
    }

    if (overtime === 0 && night === 0 && holiday === 0) {
      setError("Inserisci almeno una tipologia di ore extra.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateOvertime({
        grossMonthlySalary: salary,
        monthlyWorkingHours: monthlyHours,

        overtimeHours: overtime,
        overtimeIncrease: overtimeBonus,

        nightHours: night,
        nightIncrease: nightBonus,

        holidayHours: holiday,
        holidayIncrease: holidayBonus,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare gli straordinari."
      );
      setResult(null);
    }
  }

  function reset() {
    setGrossMonthlySalary("");
    setMonthlyWorkingHours("");
    setOvertimeHours("");
    setOvertimeIncrease("");
    setNightHours("");
    setNightIncrease("");
    setHolidayHours("");
    setHolidayIncrease("");
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Lavoro"
      categoryHref="/lavoro"
      icon="⏱️"
      title="Calcola straordinari e maggiorazioni"
      description="Stima il compenso lordo per ore straordinarie, notturne e festive usando le percentuali previste dal tuo contratto."
      currentToolId="straordinari"
      badge="Straordinari"
      secondaryBadge="Maggiorazioni"
      faqItems={faqItems}
    >
      <Alert title="Percentuali modificabili" icon="ℹ️" variant="info">
        <p>
          Le maggiorazioni cambiano in base al CCNL e alle condizioni
          contrattuali. Inserisci le percentuali reali applicate al tuo caso.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati della retribuzione"
          description="Inserisci lo stipendio lordo mensile e il monte ore mensile di riferimento."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Stipendio lordo mensile"
              value={grossMonthlySalary}
              onChange={setGrossMonthlySalary}
              placeholder="Es. 2.000"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ore lavorative mensili
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={monthlyWorkingHours}
                onChange={(event) =>
                  setMonthlyWorkingHours(event.target.value)
                }
                placeholder="Es. 173"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-8">
            <Divider label="Straordinario" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ore straordinarie
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={overtimeHours}
                onChange={(event) =>
                  setOvertimeHours(event.target.value)
                }
                placeholder="Es. 10"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <PercentageInput
              label="Maggiorazione straordinario"
              value={overtimeIncrease}
              onChange={setOvertimeIncrease}
              placeholder="Es. 25"
            />
          </div>

          <div className="mt-8">
            <Divider label="Notturno" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ore notturne
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={nightHours}
                onChange={(event) => setNightHours(event.target.value)}
                placeholder="Es. 8"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <PercentageInput
              label="Maggiorazione notturno"
              value={nightIncrease}
              onChange={setNightIncrease}
              placeholder="Es. 30"
            />
          </div>

          <div className="mt-8">
            <Divider label="Festivo" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Ore festive
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={holidayHours}
                onChange={(event) =>
                  setHolidayHours(event.target.value)
                }
                placeholder="Es. 8"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <PercentageInput
              label="Maggiorazione festivo"
              value={holidayIncrease}
              onChange={setHolidayIncrease}
              placeholder="Es. 50"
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
            calculateLabel="Calcola il compenso extra"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Compenso extra lordo"
            title={formattaEuro(result.totalExtraGrossPay)}
            description={`Stima relativa a ${formattaNumero(
              result.totalExtraHours,
              1
            )} ore extra complessive.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Paga oraria"
                value={formattaEuro(result.hourlyRate)}
                icon="⏱️"
              />

              <SummaryCard
                title="Quota base"
                value={formattaEuro(result.totalBasePay)}
                icon="💵"
              />

              <SummaryCard
                title="Maggiorazioni"
                value={formattaEuro(result.totalBonuses)}
                icon="📈"
                highlighted
              />

              <SummaryCard
                title="Totale extra"
                value={formattaEuro(result.totalExtraGrossPay)}
                icon="💰"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Il compenso base delle ore extra vale circa{" "}
                  <strong>{formattaEuro(result.totalBasePay)}</strong>.
                  Le maggiorazioni aggiungono circa{" "}
                  <strong>{formattaEuro(result.totalBonuses)}</strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Dettaglio delle ore extra
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Guarda quanto incide ogni tipologia sul totale lordo stimato.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Straordinario
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.overtimeTotal)}
                </p>

                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <p>
                    Base:{" "}
                    <strong>
                      {formattaEuro(result.overtimeBasePay)}
                    </strong>
                  </p>
                  <p>
                    Maggiorazione:{" "}
                    <strong>
                      {formattaEuro(result.overtimeBonus)}
                    </strong>
                  </p>
                </div>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Notturno
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.nightTotal)}
                </p>

                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <p>
                    Base:{" "}
                    <strong>{formattaEuro(result.nightBasePay)}</strong>
                  </p>
                  <p>
                    Maggiorazione:{" "}
                    <strong>{formattaEuro(result.nightBonus)}</strong>
                  </p>
                </div>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Festivo
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.holidayTotal)}
                </p>

                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <p>
                    Base:{" "}
                    <strong>
                      {formattaEuro(result.holidayBasePay)}
                    </strong>
                  </p>
                  <p>
                    Maggiorazione:{" "}
                    <strong>{formattaEuro(result.holidayBonus)}</strong>
                  </p>
                </div>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo straordinari" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Ore extra
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.totalExtraHours, 1)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Paga oraria
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.hourlyRate)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Maggiorazioni
                </p>

                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.totalBonuses)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale lordo
                </p>

                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(result.totalExtraGrossPay)}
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
            Il calcolo usa le ore e le maggiorazioni inserite. Il trattamento
            reale può dipendere da CCNL, livello, turnazione, regole aziendali,
            assorbimenti e modalità di calcolo della paga oraria.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}