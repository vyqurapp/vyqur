"use client";

import { useState } from "react";

import CurrencyInput from "../../../components/finance/CurrencyInput";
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
} from "../../../lib/numbers";

import {
  calculateCondoExpenses,
  type CondoExpenseResult,
} from "./calculator";

const faqItems = [
  {
    question: "Come vengono usati i millesimi?",
    answer:
      "Il simulatore applica i millesimi di proprietà alle spese annuali comuni inserite, dividendo quindi il totale in proporzione alla quota posseduta.",
  },
  {
    question: "Posso inserire spese personali extra?",
    answer:
      "Sì. Puoi aggiungere importi che riguardano solo la tua unità immobiliare e che non devono essere ripartiti con gli altri condomini.",
  },
  {
    question: "Il calcolo comprende scale, ascensore e riscaldamento?",
    answer:
      "Non automaticamente. Queste spese possono usare tabelle millesimali diverse. Il simulatore serve come stima generale e non sostituisce il riparto dell'amministratore.",
  },
  {
    question: "Posso indicare quanto ho già pagato?",
    answer:
      "Sì. Il simulatore sottrae gli importi già versati dal totale dovuto e mostra il saldo residuo.",
  },
  {
    question: "Il risultato è ufficiale?",
    answer:
      "No. È una stima semplificata basata sui dati inseriti. Il conteggio ufficiale resta quello approvato e comunicato dal condominio o dall'amministratore.",
  },
];

export default function SpeseCondominialiPage() {
  const [totalAnnualExpenses, setTotalAnnualExpenses] = useState("");
  const [ownershipThousandths, setOwnershipThousandths] = useState("");
  const [extraPersonalExpenses, setExtraPersonalExpenses] = useState("");
  const [annualPaymentsAlreadyMade, setAnnualPaymentsAlreadyMade] =
    useState("");

  const [result, setResult] = useState<CondoExpenseResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const annualExpenses = numeroNonNegativo(totalAnnualExpenses);
    const thousandths = numeroNonNegativo(ownershipThousandths);
    const personalExpenses = numeroNonNegativo(extraPersonalExpenses);
    const paymentsMade = numeroNonNegativo(annualPaymentsAlreadyMade);

    if (annualExpenses <= 0) {
      setError("Inserisci spese condominiali annuali maggiori di zero.");
      setResult(null);
      return;
    }

    if (thousandths <= 0 || thousandths > 1000) {
      setError("Inserisci millesimi di proprietà compresi tra 1 e 1000.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateCondoExpenses({
        totalAnnualExpenses: annualExpenses,
        ownershipThousandths: thousandths,
        extraPersonalExpenses: personalExpenses,
        annualPaymentsAlreadyMade: paymentsMade,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare le spese condominiali."
      );
      setResult(null);
    }
  }

  function reset() {
    setTotalAnnualExpenses("");
    setOwnershipThousandths("");
    setExtraPersonalExpenses("");
    setAnnualPaymentsAlreadyMade("");
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Casa"
      categoryHref="/casa"
      icon="🏢"
      title="Calcola le spese condominiali"
      description="Stima la tua quota annuale di spese condominiali in base ai millesimi, agli extra personali e agli importi già versati."
      currentToolId="spese-condominiali"
      badge="Condominio"
      secondaryBadge="Millesimi"
      faqItems={faqItems}
    >
      <Alert title="Riparto semplificato" icon="ℹ️" variant="info">
        <p>
          Questo strumento usa una sola quota millesimale generale. Nel
          condominio reale alcune voci possono essere ripartite con tabelle
          diverse, ad esempio scale, ascensore o riscaldamento.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del condominio"
          description="Inserisci le spese annuali complessive e la tua quota millesimale."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Spese condominiali annuali totali"
              value={totalAnnualExpenses}
              onChange={setTotalAnnualExpenses}
              placeholder="Es. 50.000"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Millesimi di proprietà
              </label>

              <input
                type="text"
                inputMode="decimal"
                value={ownershipThousandths}
                onChange={(event) =>
                  setOwnershipThousandths(event.target.value)
                }
                placeholder="Es. 75"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Inserisci la tua quota su 1.000.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Divider label="Extra e pagamenti" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Spese personali extra"
              value={extraPersonalExpenses}
              onChange={setExtraPersonalExpenses}
              placeholder="Es. 300"
            />

            <CurrencyInput
              label="Importi già versati"
              value={annualPaymentsAlreadyMade}
              onChange={setAnnualPaymentsAlreadyMade}
              placeholder="Es. 2.000"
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
            calculateLabel="Calcola la mia quota"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Quota annuale stimata"
            title={formattaEuro(result.totalDue)}
            description={`Media di circa ${formattaEuro(
              result.monthlyAverage
            )} al mese.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Quota per millesimi"
                value={formattaEuro(result.proportionalShare)}
                icon="📊"
              />

              <SummaryCard
                title="Extra personali"
                value={formattaEuro(
                  numeroNonNegativo(extraPersonalExpenses)
                )}
                icon="➕"
              />

              <SummaryCard
                title="Totale dovuto"
                value={formattaEuro(result.totalDue)}
                icon="💶"
                highlighted
              />

              <SummaryCard
                title="Saldo residuo"
                value={formattaEuro(result.remainingBalance)}
                icon="🧾"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Con una quota di{" "}
                  <strong>
                    {formattaNumero(
                      numeroNonNegativo(ownershipThousandths),
                      2
                    )}{" "}
                    millesimi
                  </strong>
                  , la tua parte delle spese comuni è circa{" "}
                  <strong>{formattaEuro(result.proportionalShare)}</strong>.
                  Dopo extra e pagamenti già effettuati, il saldo stimato è{" "}
                  <strong>{formattaEuro(result.remainingBalance)}</strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Riepilogo della tua quota
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Guarda come si compone il totale annuale stimato.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Spese comuni
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.proportionalShare)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Quota calcolata applicando i millesimi al totale annuale.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Media mensile
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.monthlyAverage)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Media ottenuta dividendo il totale annuo dovuto per 12.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Saldo residuo
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaEuro(result.remainingBalance)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Differenza tra il totale dovuto e quanto hai già versato.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo condominio" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Millesimi
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(
                    numeroNonNegativo(ownershipThousandths),
                    2
                  )}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Quota comune
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.proportionalShare)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale annuo
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.totalDue)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Da pagare
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(result.remainingBalance)}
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
            Il simulatore non sostituisce il preventivo o il consuntivo
            condominiale. Tabelle millesimali differenti, conguagli, fondi,
            lavori straordinari e spese attribuite singolarmente possono
            modificare il totale reale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}