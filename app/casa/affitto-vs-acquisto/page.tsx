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
  calculateRentVsBuy,
  type RentVsBuyResult,
} from "./calculator";

const faqItems = [
  {
    question: "Il confronto dice con certezza se conviene comprare o affittare?",
    answer:
      "No. È una simulazione economica basata sulle ipotesi inserite. Cambiando tassi, crescita dei prezzi, costi di gestione o durata del confronto, il risultato può cambiare.",
  },
  {
    question: "Come viene considerato il mutuo?",
    answer:
      "Il simulatore usa una rata mensile teorica a tasso fisso e stima il capitale residuo dopo gli anni di confronto.",
  },
  {
    question: "Perché viene considerato il valore futuro della casa?",
    answer:
      "Perché acquistando un immobile accumuli patrimonio. La stima tiene conto del valore futuro dell'immobile meno il debito residuo del mutuo.",
  },
  {
    question: "Cosa inserisco nei costi iniziali di acquisto?",
    answer:
      "Puoi includere, ad esempio, notaio, imposte, agenzia e altre spese iniziali legate all'acquisto.",
  },
  {
    question: "Il calcolo comprende tasse e manutenzione?",
    answer:
      "Solo se le inserisci nei costi annuali da proprietario. Il simulatore non aggiunge automaticamente IMU, manutenzione, assicurazioni o altre spese.",
  },
];

export default function AffittoVsAcquistoPage() {
  const [monthlyRent, setMonthlyRent] = useState("");
  const [annualRentGrowthRate, setAnnualRentGrowthRate] = useState("");

  const [propertyPrice, setPropertyPrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [annualMortgageRate, setAnnualMortgageRate] = useState("");
  const [mortgageYears, setMortgageYears] = useState("");

  const [purchaseOneTimeCosts, setPurchaseOneTimeCosts] = useState("");
  const [annualOwnershipCosts, setAnnualOwnershipCosts] = useState("");
  const [annualPropertyGrowthRate, setAnnualPropertyGrowthRate] =
    useState("");

  const [comparisonYears, setComparisonYears] = useState("");

  const [result, setResult] = useState<RentVsBuyResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const rent = numeroNonNegativo(monthlyRent);
    const rentGrowth = numeroNonNegativo(annualRentGrowthRate);

    const price = numeroPositivo(propertyPrice);
    const deposit = numeroNonNegativo(downPayment);
    const mortgageRate = numeroNonNegativo(annualMortgageRate);
    const mortgageDuration = numeroPositivo(mortgageYears);

    const purchaseCosts = numeroNonNegativo(purchaseOneTimeCosts);
    const ownershipCosts = numeroNonNegativo(annualOwnershipCosts);
    const propertyGrowth = numeroNonNegativo(annualPropertyGrowthRate);

    const years = numeroPositivo(comparisonYears);

    if (price === null) {
      setError("Inserisci un prezzo dell'immobile maggiore di zero.");
      setResult(null);
      return;
    }

    if (
      mortgageDuration === null ||
      !Number.isInteger(mortgageDuration)
    ) {
      setError("Inserisci una durata del mutuo valida.");
      setResult(null);
      return;
    }

    if (years === null || !Number.isInteger(years)) {
      setError("Gli anni di confronto devono essere un numero intero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateRentVsBuy({
        monthlyRent: rent,
        annualRentGrowthRate: rentGrowth,

        propertyPrice: price,
        downPayment: deposit,
        annualMortgageRate: mortgageRate,
        mortgageYears: mortgageDuration,

        purchaseOneTimeCosts: purchaseCosts,
        annualOwnershipCosts: ownershipCosts,
        annualPropertyGrowthRate: propertyGrowth,

        comparisonYears: years,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile confrontare affitto e acquisto."
      );
      setResult(null);
    }
  }

  function reset() {
    setMonthlyRent("");
    setAnnualRentGrowthRate("");

    setPropertyPrice("");
    setDownPayment("");
    setAnnualMortgageRate("");
    setMortgageYears("");

    setPurchaseOneTimeCosts("");
    setAnnualOwnershipCosts("");
    setAnnualPropertyGrowthRate("");

    setComparisonYears("");

    setResult(null);
    setError("");
  }

  const winnerLabel =
    result?.cheaperOption === "buy"
      ? "Acquisto"
      : result?.cheaperOption === "rent"
      ? "Affitto"
      : "Parità";

  return (
    <ToolTemplate
      category="Casa"
      categoryHref="/casa"
      icon="⚖️"
      title="Confronta affitto e acquisto"
      description="Metti a confronto il costo dell'affitto con quello dell'acquisto di una casa usando mutuo, anticipo, spese e valore futuro dell'immobile."
      currentToolId="affitto-vs-acquisto"
      badge="Affitto vs acquisto"
      secondaryBadge="Casa"
      faqItems={faqItems}
    >
      <Alert title="Confronto basato su ipotesi" icon="ℹ️" variant="info">
        <p>
          Il risultato dipende molto dalle ipotesi che inserisci. Usa valori
          realistici e prova più scenari prima di trarre conclusioni.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del confronto"
          description="Inserisci i costi dell'affitto e quelli dell'acquisto per lo stesso orizzonte temporale."
        >
          <div>
            <Divider label="Affitto" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Affitto mensile"
              value={monthlyRent}
              onChange={setMonthlyRent}
              placeholder="Es. 850"
            />

            <PercentageInput
              label="Crescita annua dell'affitto"
              value={annualRentGrowthRate}
              onChange={setAnnualRentGrowthRate}
              placeholder="Es. 2"
            />
          </div>

          <div className="mt-8">
            <Divider label="Acquisto" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Prezzo dell'immobile"
              value={propertyPrice}
              onChange={setPropertyPrice}
              placeholder="Es. 220.000"
            />

            <CurrencyInput
              label="Anticipo"
              value={downPayment}
              onChange={setDownPayment}
              placeholder="Es. 44.000"
            />

            <PercentageInput
              label="Tasso annuo del mutuo"
              value={annualMortgageRate}
              onChange={setAnnualMortgageRate}
              placeholder="Es. 3,5"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Durata del mutuo
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={mortgageYears}
                  onChange={(event) =>
                    setMortgageYears(event.target.value)
                  }
                  placeholder="Es. 25"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  anni
                </span>
              </div>
            </div>

            <CurrencyInput
              label="Costi iniziali di acquisto"
              value={purchaseOneTimeCosts}
              onChange={setPurchaseOneTimeCosts}
              placeholder="Es. 15.000"
            />

            <CurrencyInput
              label="Costi annuali da proprietario"
              value={annualOwnershipCosts}
              onChange={setAnnualOwnershipCosts}
              placeholder="Es. 2.500"
            />

            <PercentageInput
              label="Crescita annua valore casa"
              value={annualPropertyGrowthRate}
              onChange={setAnnualPropertyGrowthRate}
              placeholder="Es. 1,5"
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Anni di confronto
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="numeric"
                  value={comparisonYears}
                  onChange={(event) =>
                    setComparisonYears(event.target.value)
                  }
                  placeholder="Es. 10"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  anni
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
            calculateLabel="Confronta affitto e acquisto"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Scenario più conveniente"
            title={winnerLabel}
            description={
              result.cheaperOption === "equal"
                ? "I due scenari risultano molto vicini con le ipotesi inserite."
                : `Differenza stimata di ${formattaEuro(
                    Math.abs(result.difference)
                  )} nel periodo analizzato.`
            }
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Costo affitto"
                value={formattaEuro(result.totalRentCost)}
                icon="🔑"
                highlighted={result.cheaperOption === "rent"}
              />

              <SummaryCard
                title="Costo effettivo acquisto"
                value={formattaEuro(result.effectiveBuyCost)}
                icon="🏠"
                highlighted={result.cheaperOption === "buy"}
              />

              <SummaryCard
                title="Patrimonio casa"
                value={formattaEuro(result.estimatedHomeEquity)}
                icon="📈"
              />

              <SummaryCard
                title="Differenza"
                value={formattaEuro(Math.abs(result.difference))}
                icon="⚖️"
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Nei{" "}
                  <strong>
                    {formattaNumero(
                      numeroNonNegativo(comparisonYears),
                      0
                    )}{" "}
                    anni
                  </strong>{" "}
                  considerati, l'affitto costa circa{" "}
                  <strong>{formattaEuro(result.totalRentCost)}</strong>.
                  L'acquisto comporta esborsi complessivi per{" "}
                  <strong>{formattaEuro(result.totalPurchaseCashOut)}</strong>,
                  ma lascia un patrimonio netto stimato nella casa di{" "}
                  <strong>{formattaEuro(result.estimatedHomeEquity)}</strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Dettaglio dell'acquisto
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Il confronto separa i soldi effettivamente pagati dal valore
              patrimoniale che rimane nell'immobile.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Rate mutuo pagate
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.totalMortgagePaid)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Totale delle rate teoriche pagate nel periodo di confronto.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Valore casa stimato
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.estimatedPropertyValue)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Valore futuro ottenuto applicando la crescita annua inserita.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Mutuo residuo
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaEuro(result.estimatedRemainingMortgage)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Capitale teoricamente ancora da rimborsare alla fine del
                  periodo.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo confronto" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Affitto
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.totalRentCost)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Esborsi acquisto
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.totalPurchaseCashOut)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Equity casa
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.estimatedHomeEquity)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Più conveniente
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {winnerLabel}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Confronto indicativo"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il simulatore non considera automaticamente fiscalità, rendimento
            alternativo dell'anticipo, inflazione, costi di vendita, variazioni
            del tasso, manutenzioni straordinarie o altri elementi che possono
            incidere sulla convenienza reale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}