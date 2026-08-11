"use client";

import Breadcrumb from "../../../components/Breadcrumb";
import { useMemo, useState } from "react";
import RelatedTools from "../../../components/RelatedTools/RelatedTools";
import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import FAQ from "../../../components/FAQ";
import ToolLayout from "../../../components/ToolLayout";

import AmortizationTable from "../../../components/finance/AmortizationTable";
import ChartCard from "../../../components/finance/ChartCard";
import CurrencyInput from "../../../components/finance/CurrencyInput";
import PercentageInput from "../../../components/finance/PercentageInput";
import ScenarioCard from "../../../components/finance/ScenarioCard";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";
import Divider from "../../../components/ui/Divider";
import Stat from "../../../components/ui/Stat";

import {
  formattaEuro,
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateMortgage,
  type MortgageResult,
} from "./calculator";

type MortgageScenario = {
  label: string;
  durationYears: number;
  monthlyPayment: number;
  totalInterest: number;
  totalPayments: number;
};

export default function MutuoPage() {
  const [propertyPrice, setPropertyPrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [durationYears, setDurationYears] = useState("");
  const [initialCosts, setInitialCosts] = useState("");

  const [result, setResult] = useState<MortgageResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const price = numeroPositivo(propertyPrice);
    const deposit = numeroNonNegativo(downPayment);
    const rate = numeroNonNegativo(annualRate);
    const years = numeroPositivo(durationYears);
    const costs = numeroNonNegativo(initialCosts);

    if (price === null) {
      setError("Inserisci un prezzo dell’immobile maggiore di zero.");
      setResult(null);
      return;
    }

    if (deposit >= price) {
      setError(
        "L’anticipo deve essere inferiore al prezzo dell’immobile."
      );
      setResult(null);
      return;
    }

    if (years === null || !Number.isInteger(years)) {
      setError("Inserisci una durata valida espressa in anni interi.");
      setResult(null);
      return;
    }

    if (years < 5 || years > 40) {
      setError("La durata deve essere compresa tra 5 e 40 anni.");
      setResult(null);
      return;
    }

    if (rate > 20) {
      setError("Controlla il TAN inserito: sembra superiore al 20%.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateMortgage({
        propertyPrice: price,
        downPayment: deposit,
        annualRate: rate,
        durationYears: years,
        initialCosts: costs,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il mutuo."
      );
      setResult(null);
    }
  }

  function reset() {
    setPropertyPrice("");
    setDownPayment("");
    setAnnualRate("");
    setDurationYears("");
    setInitialCosts("");
    setResult(null);
    setError("");
  }

  const scenarios = useMemo<MortgageScenario[]>(() => {
    if (!result) {
      return [];
    }

    const price = numeroNonNegativo(propertyPrice);
    const deposit = numeroNonNegativo(downPayment);
    const rate = numeroNonNegativo(annualRate);
    const costs = numeroNonNegativo(initialCosts);
    const selectedYears = numeroNonNegativo(durationYears);

    const durations = Array.from(
      new Set(
        [
          Math.max(selectedYears - 5, 5),
          selectedYears,
          Math.min(selectedYears + 5, 40),
        ].filter((years) => years > 0)
      )
    ).sort((a, b) => a - b);

    return durations.map((years) => {
      const scenarioResult = calculateMortgage({
        propertyPrice: price,
        downPayment: deposit,
        annualRate: rate,
        durationYears: years,
        initialCosts: costs,
      });

      return {
        label:
          years === selectedYears
            ? "Durata scelta"
            : years < selectedYears
              ? "Durata più breve"
              : "Durata più lunga",
        durationYears: years,
        monthlyPayment: scenarioResult.monthlyPayment,
        totalInterest: scenarioResult.totalInterest,
        totalPayments: scenarioResult.totalPayments,
      };
    });
  }, [
    result,
    propertyPrice,
    downPayment,
    annualRate,
    durationYears,
    initialCosts,
  ]);

  const loanToValue = useMemo(() => {
    if (!result) {
      return 0;
    }

    const price = numeroNonNegativo(propertyPrice);

    return price > 0 ? (result.loanAmount / price) * 100 : 0;
  }, [result, propertyPrice]);

  const principalShare = result
    ? (result.loanAmount / result.totalPayments) * 100
    : 0;

  const interestShare = result
    ? (result.totalInterest / result.totalPayments) * 100
    : 0;

  return (
    <ToolLayout
      category="Finanza"
      categoryHref="/finanza"
      icon="🏦"
      title="Calcola la rata del mutuo"
      description="Stima rata mensile, interessi, costo complessivo e piano di ammortamento del mutuo."
    >
      <div className="mb-8">
  <Breadcrumb
    items={[
      { label: "Home", href: "/" },
      { label: "Finanza", href: "/finanza" },
      { label: "Mutuo" },
    ]}
  />
</div>
      <div className="mb-6 flex flex-wrap gap-3">
        <Badge>Mutuo</Badge>
        <Badge variant="slate">Ammortamento alla francese</Badge>
      </div>

      <Alert title="Prima di iniziare" icon="ℹ️" variant="info">
        <p>
          Inserisci il <strong>TAN</strong> del mutuo. Il calcolo non
          rappresenta il TAEG, perché non include automaticamente tutte le
          spese, assicurazioni e commissioni previste dalla banca.
        </p>
      </Alert>

      <Card className="mt-8" padding="large">
        <div className="grid gap-6 sm:grid-cols-2">
          <CurrencyInput
            label="Prezzo dell’immobile"
            value={propertyPrice}
            onChange={setPropertyPrice}
            placeholder="Es. 250.000"
          />

          <CurrencyInput
            label="Anticipo"
            value={downPayment}
            onChange={setDownPayment}
            placeholder="Es. 50.000"
            description="Somma pagata con risorse proprie."
          />

          <PercentageInput
            label="TAN annuale"
            value={annualRate}
            onChange={setAnnualRate}
            placeholder="Es. 3,2"
          />

          <div>
            <label className="mb-2 block text-sm font-black text-slate-950">
              Durata del mutuo
            </label>

            <div className="flex overflow-hidden rounded-2xl border border-slate-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
              <input
                type="text"
                inputMode="numeric"
                value={durationYears}
                onChange={(event) => setDurationYears(event.target.value)}
                placeholder="Es. 25"
                className="min-w-0 flex-1 px-4 py-4 text-lg font-semibold text-slate-950 outline-none placeholder:text-slate-500"
              />

              <span className="flex items-center border-l border-slate-300 bg-slate-100 px-4 font-black text-slate-950">
                anni
              </span>
            </div>
          </div>

          <CurrencyInput
            label="Spese iniziali"
            value={initialCosts}
            onChange={setInitialCosts}
            placeholder="Es. 3.500"
            description="Istruttoria, perizia, notaio e altri costi facoltativi."
          />
        </div>

        {error && (
          <div className="mt-7">
            <Alert title="Controlla i dati inseriti" icon="⚠️" variant="danger">
              <p>{error}</p>
            </Alert>
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Button onClick={calculate} larghezzaCompleta>
            Calcola il mutuo
          </Button>

          <Button
            onClick={reset}
            variante="secondario"
            larghezzaCompleta
          >
            Reset
          </Button>
        </div>
      </Card>

      {result && (
        <>
          <section className="mt-8 rounded-3xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
              Rata mensile stimata
            </p>

            <p className="mt-3 text-5xl font-black tracking-tight text-slate-950">
              {formattaEuro(result.monthlyPayment)}
            </p>

            <p className="mt-3 font-bold text-slate-800">
              per {durationYears} anni
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat
                label="Importo mutuo"
                value={formattaEuro(result.loanAmount)}
                icon="🏦"
              />

              <Stat
                label="Interessi totali"
                value={formattaEuro(result.totalInterest)}
                icon="📈"
                highlighted
              />

              <Stat
                label="Totale rate"
                value={formattaEuro(result.totalPayments)}
                icon="📅"
              />

              <Stat
                label="Costo complessivo"
                value={formattaEuro(result.totalCost)}
                icon="💶"
                highlighted
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Gli interessi rappresentano circa{" "}
                  <strong>
                    {formattaPercentuale(result.interestPercentage)}
                  </strong>{" "}
                  dell’importo finanziato.
                </p>

                <p className="mt-3">
                  Il rapporto tra mutuo e prezzo dell’immobile è circa{" "}
                  <strong>{formattaPercentuale(loanToValue)}</strong>.
                </p>
              </Alert>

              <Alert
                title="Valuta la sostenibilità"
                icon="🧠"
                variant={loanToValue > 80 ? "warning" : "success"}
              >
                <p>
                  {loanToValue > 80
                    ? "Stai finanziando oltre l’80% del prezzo dell’immobile. Potrebbero essere richieste garanzie aggiuntive o condizioni meno favorevoli."
                    : "L’anticipo riduce l’importo finanziato e può aiutare a contenere rata e interessi."}
                </p>
              </Alert>
            </div>
          </section>

          <div className="mt-8">
            <ChartCard
              title="Capitale e interessi"
              description="Confronto tra la somma presa in prestito e gli interessi pagati nel tempo."
              footer={
                <p>
                  Le percentuali si riferiscono al totale delle rate, senza
                  includere l’anticipo e le spese iniziali.
                </p>
              }
            >
              <div className="flex h-16 w-full overflow-hidden rounded-2xl bg-slate-100">
                <div
                  className="flex items-center justify-center bg-blue-600 px-3 text-sm font-black text-white"
                  style={{ width: `${principalShare}%` }}
                >
                  {principalShare >= 18
                    ? `${formattaPercentuale(principalShare)} capitale`
                    : ""}
                </div>

                <div
                  className="flex items-center justify-center bg-slate-800 px-3 text-sm font-black text-white"
                  style={{ width: `${interestShare}%` }}
                >
                  {interestShare >= 18
                    ? `${formattaPercentuale(interestShare)} interessi`
                    : ""}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-black text-slate-700">
                    Capitale
                  </p>
                  <p className="mt-2 text-2xl font-black text-slate-950">
                    {formattaEuro(result.loanAmount)}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-sm font-black text-slate-700">
                    Interessi
                  </p>
                  <p className="mt-2 text-2xl font-black text-slate-950">
                    {formattaEuro(result.totalInterest)}
                  </p>
                </div>
              </div>
            </ChartCard>
          </div>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Confronto tra durate
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Una durata più breve aumenta la rata, ma può ridurre
              sensibilmente gli interessi complessivi.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {scenarios.map((scenario) => (
                <ScenarioCard
                  key={scenario.durationYears}
                  title={scenario.label}
                  subtitle={`${scenario.durationYears} anni`}
                  value={formattaEuro(scenario.monthlyPayment)}
                  badge={
                    scenario.durationYears === Number(durationYears)
                      ? "Scelta attuale"
                      : undefined
                  }
                  highlighted={
                    scenario.durationYears === Number(durationYears)
                  }
                >
                  <div className="space-y-2 text-sm text-slate-800">
                    <p>
                      Interessi:{" "}
                      <strong>
                        {formattaEuro(scenario.totalInterest)}
                      </strong>
                    </p>

                    <p>
                      Totale rate:{" "}
                      <strong>
                        {formattaEuro(scenario.totalPayments)}
                      </strong>
                    </p>
                  </div>
                </ScenarioCard>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-slate-950">
                  Piano di ammortamento
                </h2>

                <p className="mt-3 leading-7 text-slate-800">
                  Prime 12 rate con quota capitale, quota interessi e debito
                  residuo.
                </p>
              </div>

              <Badge variant="slate">
                {result.amortization.length} rate totali
              </Badge>
            </div>

            <div className="mt-6">
              <AmortizationTable
                rows={result.amortization}
                maxRows={12}
              />
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Prezzo immobile
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(numeroNonNegativo(propertyPrice))}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Anticipo
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(numeroNonNegativo(downPayment))}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Spese iniziali
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(numeroNonNegativo(initialCosts))}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Stima indicativa"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il risultato non include automaticamente TAEG, assicurazioni,
            imposte, costi notarili, eventuali commissioni e variazioni dei
            tassi. Verifica sempre il preventivo e il piano ufficiale della
            banca.
          </p>
        </Alert>
      </div>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
          Guida al calcolo del mutuo
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          Come calcolare la rata del mutuo
        </h2>

        <div className="mt-5 space-y-4 leading-8 text-slate-800">
          <p>
            Il <strong>calcolo del mutuo</strong> permette di stimare la rata
            mensile partendo dall'importo da finanziare, dal TAN e dalla durata.
            Con il simulatore Vyqur puoi inserire il prezzo dell'immobile,
            l'anticipo disponibile, il tasso annuale e gli anni del finanziamento
            per ottenere una stima immediata della rata.
          </p>

          <p>
            Oltre alla <strong>rata del mutuo</strong>, il risultato mostra
            l'importo finanziato, gli interessi complessivi, il totale delle rate
            e un esempio di piano di ammortamento. In questo modo puoi confrontare
            durate diverse e capire quanto una rata più bassa possa aumentare il
            costo totale degli interessi nel tempo.
          </p>

          <h3 className="pt-2 text-xl font-black text-slate-950">
            TAN, durata e anticipo: cosa cambia nella simulazione
          </h3>

          <p>
            Un TAN più alto aumenta normalmente sia la rata sia gli interessi
            complessivi. Una durata più lunga tende invece a ridurre la rata
            mensile, ma può far crescere il costo totale del mutuo. Un anticipo
            maggiore riduce l'importo da finanziare e, di conseguenza, può
            diminuire rata e interessi.
          </p>

          <p>
            La simulazione è indicativa e non sostituisce il preventivo della
            banca: il TAEG e il costo reale possono includere istruttoria,
            perizia, assicurazioni, commissioni e altre spese non comprese
            automaticamente nel calcolo.
          </p>
        </div>
      </section>

      <div className="mt-8">
        <FAQ
          items={[
            {
              question: "Qual è la differenza tra TAN e TAEG?",
              answer:
                "Il TAN indica il tasso di interesse applicato al capitale. Il TAEG comprende anche diversi costi accessori e permette di confrontare meglio due offerte.",
            },
            {
              question: "Che cos’è l’ammortamento alla francese?",
              answer:
                "È il piano più comune in Italia: la rata rimane generalmente costante, mentre all’inizio contiene più interessi e meno capitale.",
            },
            {
              question: "Conviene scegliere una durata più breve?",
              answer:
                "Riduce normalmente gli interessi totali, ma aumenta la rata mensile. La scelta deve essere sostenibile rispetto al reddito e alle altre spese.",
            },
            {
              question: "Quanto anticipo serve?",
              answer:
                "Dipende dalla banca e dalla situazione personale. Spesso finanziare una quota non superiore all’80% del valore dell’immobile può facilitare l’accesso a condizioni migliori.",
            },
            {
              question: "Il risultato coincide con quello della banca?",
              answer:
                "Non necessariamente. La banca può applicare arrotondamenti, costi, assicurazioni e condizioni contrattuali non presenti nella simulazione.",
            },
          ]}
        />
      </div>
      <RelatedTools currentToolId="mutuo" />
    </ToolLayout>
  );
}