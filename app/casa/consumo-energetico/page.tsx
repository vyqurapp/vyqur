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
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
} from "../../../lib/numbers";

import {
  calculateEnergyConsumption,
  type EnergyConsumptionResult,
} from "./calculator";

const faqItems = [
  {
    question: "Il prezzo dell'energia è aggiornato automaticamente?",
    answer:
      "No. Devi inserire il prezzo che vuoi usare per elettricità e gas, così la stima resta coerente con la tua tariffa o con lo scenario che vuoi simulare.",
  },
  {
    question: "Cosa sono i costi fissi mensili?",
    answer:
      "Sono importi che non dipendono direttamente dai consumi, come alcune quote fisse presenti in bolletta.",
  },
  {
    question: "Posso usare il calcolatore anche senza gas?",
    answer:
      "Sì. Lascia a zero i campi del gas se la tua abitazione usa solo energia elettrica.",
  },
  {
    question: "Gli altri costi energetici cosa comprendono?",
    answer:
      "Puoi usarli per aggiungere, ad esempio, pellet, legna, GPL o altri costi energetici annuali non inclusi nei campi principali.",
  },
  {
    question: "Il risultato coincide con la bolletta reale?",
    answer:
      "Non necessariamente. È una stima basata sui consumi e sui prezzi inseriti e non ricostruisce tutte le componenti tariffarie, imposte o conguagli.",
  },
];

export default function ConsumoEnergeticoPage() {
  const [monthlyElectricityKwh, setMonthlyElectricityKwh] =
    useState("");
  const [electricityPricePerKwh, setElectricityPricePerKwh] =
    useState("");
  const [
    fixedMonthlyElectricityCost,
    setFixedMonthlyElectricityCost,
  ] = useState("");

  const [annualGasSmc, setAnnualGasSmc] = useState("");
  const [gasPricePerSmc, setGasPricePerSmc] = useState("");
  const [fixedMonthlyGasCost, setFixedMonthlyGasCost] = useState("");

  const [otherAnnualEnergyCosts, setOtherAnnualEnergyCosts] =
    useState("");

  const [result, setResult] =
    useState<EnergyConsumptionResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const monthlyKwh = numeroNonNegativo(monthlyElectricityKwh);
    const electricityPrice = numeroNonNegativo(
      electricityPricePerKwh
    );
    const electricityFixed = numeroNonNegativo(
      fixedMonthlyElectricityCost
    );

    const gasSmc = numeroNonNegativo(annualGasSmc);
    const gasPrice = numeroNonNegativo(gasPricePerSmc);
    const gasFixed = numeroNonNegativo(fixedMonthlyGasCost);

    const otherCosts = numeroNonNegativo(otherAnnualEnergyCosts);

    if (
      monthlyKwh === 0 &&
      gasSmc === 0 &&
      otherCosts === 0
    ) {
      setError(
        "Inserisci almeno un consumo o un costo energetico."
      );
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateEnergyConsumption({
        monthlyElectricityKwh: monthlyKwh,
        electricityPricePerKwh: electricityPrice,
        fixedMonthlyElectricityCost: electricityFixed,

        annualGasSmc: gasSmc,
        gasPricePerSmc: gasPrice,
        fixedMonthlyGasCost: gasFixed,

        otherAnnualEnergyCosts: otherCosts,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile stimare i consumi energetici."
      );
      setResult(null);
    }
  }

  function reset() {
    setMonthlyElectricityKwh("");
    setElectricityPricePerKwh("");
    setFixedMonthlyElectricityCost("");

    setAnnualGasSmc("");
    setGasPricePerSmc("");
    setFixedMonthlyGasCost("");

    setOtherAnnualEnergyCosts("");

    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Casa"
      categoryHref="/casa"
      icon="⚡"
      title="Calcola i consumi energetici di casa"
      description="Stima il costo annuale e mensile di elettricità, gas e altri consumi energetici usando i prezzi che vuoi simulare."
      currentToolId="consumo-energetico"
      badge="Energia"
      secondaryBadge="Casa"
      faqItems={faqItems}
    >
      <Alert title="Tariffe personalizzabili" icon="ℹ️" variant="info">
        <p>
          Prezzi e quote fisse cambiano in base al contratto e al periodo.
          Inserisci i tuoi valori per ottenere una stima più utile.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati dei consumi"
          description="Inserisci consumi e prezzi di elettricità, gas ed eventuali altre fonti energetiche."
        >
          <div>
            <Divider label="Elettricità" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Consumo elettrico mensile
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={monthlyElectricityKwh}
                  onChange={(event) =>
                    setMonthlyElectricityKwh(event.target.value)
                  }
                  placeholder="Es. 250"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  kWh
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Prezzo energia
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={electricityPricePerKwh}
                  onChange={(event) =>
                    setElectricityPricePerKwh(event.target.value)
                  }
                  placeholder="Es. 0,25"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-20 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  €/kWh
                </span>
              </div>
            </div>

            <CurrencyInput
              label="Costi fissi mensili luce"
              value={fixedMonthlyElectricityCost}
              onChange={setFixedMonthlyElectricityCost}
              placeholder="Es. 15"
            />
          </div>

          <div className="mt-8">
            <Divider label="Gas" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Consumo gas annuale
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={annualGasSmc}
                  onChange={(event) =>
                    setAnnualGasSmc(event.target.value)
                  }
                  placeholder="Es. 800"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  Smc
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Prezzo gas
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={gasPricePerSmc}
                  onChange={(event) =>
                    setGasPricePerSmc(event.target.value)
                  }
                  placeholder="Es. 1,10"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-20 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  €/Smc
                </span>
              </div>
            </div>

            <CurrencyInput
              label="Costi fissi mensili gas"
              value={fixedMonthlyGasCost}
              onChange={setFixedMonthlyGasCost}
              placeholder="Es. 12"
            />
          </div>

          <div className="mt-8">
            <Divider label="Altri costi" />
          </div>

          <div className="mt-6 max-w-md">
            <CurrencyInput
              label="Altri costi energetici annuali"
              value={otherAnnualEnergyCosts}
              onChange={setOtherAnnualEnergyCosts}
              placeholder="Es. 300"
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
            calculateLabel="Calcola i consumi"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Costo energetico annuo stimato"
            title={formattaEuro(result.totalAnnualEnergyCost)}
            description={`Media di circa ${formattaEuro(
              result.averageMonthlyEnergyCost
            )} al mese.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Elettricità annua"
                value={formattaEuro(result.annualElectricityCost)}
                icon="⚡"
              />

              <SummaryCard
                title="Gas annuo"
                value={formattaEuro(result.annualGasCost)}
                icon="🔥"
              />

              <SummaryCard
                title="Altri costi"
                value={formattaEuro(
                  numeroNonNegativo(otherAnnualEnergyCosts)
                )}
                icon="➕"
              />

              <SummaryCard
                title="Totale annuo"
                value={formattaEuro(result.totalAnnualEnergyCost)}
                icon="💶"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Il consumo elettrico stimato è di{" "}
                  <strong>
                    {formattaNumero(result.annualElectricityKwh, 0)} kWh
                    all'anno
                  </strong>
                  . Nel costo totale, l'elettricità pesa circa{" "}
                  <strong>
                    {formattaPercentuale(
                      result.electricitySharePercentage
                    )}
                  </strong>{" "}
                  e il gas circa{" "}
                  <strong>
                    {formattaPercentuale(result.gasSharePercentage)}
                  </strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Dettaglio dei costi
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Separa la componente legata ai consumi dalle quote fisse
              inserite.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Elettricità
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.annualElectricityCost)}
                </p>

                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <p>
                    Consumi:{" "}
                    <strong>
                      {formattaEuro(
                        result.annualElectricityVariableCost
                      )}
                    </strong>
                  </p>
                  <p>
                    Quote fisse:{" "}
                    <strong>
                      {formattaEuro(
                        result.annualElectricityFixedCost
                      )}
                    </strong>
                  </p>
                </div>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Gas
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.annualGasCost)}
                </p>

                <div className="mt-4 space-y-2 text-sm text-slate-700">
                  <p>
                    Consumi:{" "}
                    <strong>
                      {formattaEuro(result.annualGasVariableCost)}
                    </strong>
                  </p>
                  <p>
                    Quote fisse:{" "}
                    <strong>
                      {formattaEuro(result.annualGasFixedCost)}
                    </strong>
                  </p>
                </div>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Media mensile
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaEuro(result.averageMonthlyEnergyCost)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Media del costo energetico complessivo su 12 mesi.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo energia" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Consumo luce
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.annualElectricityKwh, 0)} kWh
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Luce
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.annualElectricityCost)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Gas
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.annualGasCost)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(result.totalAnnualEnergyCost)}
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
            Il simulatore non ricostruisce tutte le componenti di una bolletta
            reale. Imposte, oneri, fasce orarie, conguagli, bonus, accise,
            potenza impegnata e condizioni contrattuali possono modificare il
            totale effettivo.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}