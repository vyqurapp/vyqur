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
  calculateRenovation,
  type RenovationQuality,
  type RenovationResult,
} from "./calculator";

const qualityOptions: {
  value: RenovationQuality;
  label: string;
  description: string;
}[] = [
  {
    value: "economica",
    label: "Economica",
    description: "Finiture semplici e interventi essenziali.",
  },
  {
    value: "standard",
    label: "Standard",
    description: "Livello medio con materiali e finiture di fascia intermedia.",
  },
  {
    value: "premium",
    label: "Premium",
    description: "Finiture di livello superiore e lavori più complessi.",
  },
];

const faqItems = [
  {
    question: "Il costo al metro quadro è un prezzo reale?",
    answer:
      "No. È un valore orientativo usato per costruire una stima iniziale. Il costo effettivo dipende da città, stato dell'immobile, materiali, impresa, progettazione e complessità dei lavori.",
  },
  {
    question: "Perché posso aggiungere i singoli lavori?",
    answer:
      "Per rendere la stima più personalizzabile. Puoi aggiungere demolizioni, impianti, bagni, cucina, infissi, pavimenti, tinteggiatura e altri costi.",
  },
  {
    question: "A cosa serve la percentuale per imprevisti?",
    answer:
      "Serve a creare un margine per spese non previste. Il simulatore applica la percentuale al subtotale dei lavori.",
  },
  {
    question: "Il calcolo comprende IVA e parcelle professionali?",
    answer:
      "Solo se le inserisci negli altri costi. Il simulatore non aggiunge automaticamente IVA, progettazione, pratiche, direzione lavori o altre spese professionali.",
  },
  {
    question: "Il risultato sostituisce un preventivo?",
    answer:
      "No. Serve per avere un ordine di grandezza e confrontare scenari. Per decidere davvero servono sopralluogo e preventivi dettagliati.",
  },
];

export default function RistrutturazionePage() {
  const [areaSqm, setAreaSqm] = useState("");
  const [quality, setQuality] = useState<RenovationQuality>("standard");

  const [demolitionCost, setDemolitionCost] = useState("");
  const [systemsCost, setSystemsCost] = useState("");
  const [bathroomsCost, setBathroomsCost] = useState("");
  const [kitchenCost, setKitchenCost] = useState("");
  const [windowsCost, setWindowsCost] = useState("");
  const [flooringCost, setFlooringCost] = useState("");
  const [paintingCost, setPaintingCost] = useState("");
  const [otherCosts, setOtherCosts] = useState("");
  const [contingencyRate, setContingencyRate] = useState("");

  const [result, setResult] = useState<RenovationResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const area = numeroPositivo(areaSqm);

    if (area === null) {
      setError("Inserisci una superficie maggiore di zero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateRenovation({
        areaSqm: area,
        quality,
        demolitionCost: numeroNonNegativo(demolitionCost),
        systemsCost: numeroNonNegativo(systemsCost),
        bathroomsCost: numeroNonNegativo(bathroomsCost),
        kitchenCost: numeroNonNegativo(kitchenCost),
        windowsCost: numeroNonNegativo(windowsCost),
        flooringCost: numeroNonNegativo(flooringCost),
        paintingCost: numeroNonNegativo(paintingCost),
        otherCosts: numeroNonNegativo(otherCosts),
        contingencyRate: numeroNonNegativo(contingencyRate),
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile stimare la ristrutturazione."
      );
      setResult(null);
    }
  }

  function reset() {
    setAreaSqm("");
    setQuality("standard");

    setDemolitionCost("");
    setSystemsCost("");
    setBathroomsCost("");
    setKitchenCost("");
    setWindowsCost("");
    setFlooringCost("");
    setPaintingCost("");
    setOtherCosts("");
    setContingencyRate("");

    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Casa"
      categoryHref="/casa"
      icon="🛠️"
      title="Stima il costo di una ristrutturazione"
      description="Calcola un budget indicativo partendo dalla superficie, dal livello delle finiture e dai principali lavori previsti."
      currentToolId="ristrutturazione"
      badge="Ristrutturazione"
      secondaryBadge="Budget casa"
      faqItems={faqItems}
    >
      <Alert title="Stima orientativa" icon="ℹ️" variant="info">
        <p>
          I costi al metro quadro sono valori di riferimento semplificati. Il
          prezzo reale può cambiare molto in base alla zona, allo stato
          dell'immobile, ai materiali e all'impresa scelta.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati della ristrutturazione"
          description="Inserisci superficie, livello delle finiture e costi aggiuntivi che vuoi includere."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Superficie dell'immobile
              </label>

              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={areaSqm}
                  onChange={(event) => setAreaSqm(event.target.value)}
                  placeholder="Es. 90"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  m²
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Livello della ristrutturazione
              </label>

              <select
                value={quality}
                onChange={(event) =>
                  setQuality(event.target.value as RenovationQuality)
                }
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-base font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                {qualityOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {
                  qualityOptions.find(
                    (option) => option.value === quality
                  )?.description
                }
              </p>
            </div>
          </div>

          <div className="mt-8">
            <Divider label="Lavori aggiuntivi" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="Demolizioni"
              value={demolitionCost}
              onChange={setDemolitionCost}
              placeholder="Es. 3.000"
            />

            <CurrencyInput
              label="Impianti"
              value={systemsCost}
              onChange={setSystemsCost}
              placeholder="Es. 12.000"
            />

            <CurrencyInput
              label="Bagni"
              value={bathroomsCost}
              onChange={setBathroomsCost}
              placeholder="Es. 8.000"
            />

            <CurrencyInput
              label="Cucina"
              value={kitchenCost}
              onChange={setKitchenCost}
              placeholder="Es. 7.000"
            />

            <CurrencyInput
              label="Infissi"
              value={windowsCost}
              onChange={setWindowsCost}
              placeholder="Es. 9.000"
            />

            <CurrencyInput
              label="Pavimenti"
              value={flooringCost}
              onChange={setFlooringCost}
              placeholder="Es. 6.000"
            />

            <CurrencyInput
              label="Tinteggiatura"
              value={paintingCost}
              onChange={setPaintingCost}
              placeholder="Es. 2.500"
            />

            <CurrencyInput
              label="Altri costi"
              value={otherCosts}
              onChange={setOtherCosts}
              placeholder="Es. 4.000"
            />
          </div>

          <div className="mt-8">
            <Divider label="Margine di sicurezza" />
          </div>

          <div className="mt-6 max-w-md">
            <PercentageInput
              label="Imprevisti"
              value={contingencyRate}
              onChange={setContingencyRate}
              placeholder="Es. 10"
              description="Percentuale aggiunta al subtotale dei lavori."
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
            calculateLabel="Stima la ristrutturazione"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Budget complessivo stimato"
            title={formattaEuro(result.totalEstimatedCost)}
            description={`Costo medio di circa ${formattaEuro(
              result.averageCostPerSqm
            )} per m².`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Costo base"
                value={formattaEuro(result.baseRenovationCost)}
                icon="🏠"
              />

              <SummaryCard
                title="Lavori aggiuntivi"
                value={formattaEuro(result.additionalWorksCost)}
                icon="🛠️"
              />

              <SummaryCard
                title="Imprevisti"
                value={formattaEuro(result.contingencyAmount)}
                icon="⚠️"
              />

              <SummaryCard
                title="Totale stimato"
                value={formattaEuro(result.totalEstimatedCost)}
                icon="💶"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Per una superficie di{" "}
                  <strong>{formattaNumero(numeroNonNegativo(areaSqm), 1)} m²</strong>,
                  il livello scelto parte da circa{" "}
                  <strong>{formattaEuro(result.baseCostPerSqm)} al m²</strong>.
                  Con gli extra inseriti e il margine per imprevisti, il budget
                  complessivo stimato arriva a{" "}
                  <strong>{formattaEuro(result.totalEstimatedCost)}</strong>.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Composizione del budget
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Il totale combina il costo base per superficie con i lavori che
              hai aggiunto manualmente.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Base ristrutturazione
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.baseRenovationCost)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  {formattaNumero(numeroNonNegativo(areaSqm), 1)} m² ×{" "}
                  {formattaEuro(result.baseCostPerSqm)} al m².
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Extra lavori
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.additionalWorksCost)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Somma delle voci aggiuntive inserite nel preventivo.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Costo medio finale
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaEuro(result.averageCostPerSqm)}/m²
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Include anche gli extra e la percentuale per imprevisti.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo ristrutturazione" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Superficie
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(numeroNonNegativo(areaSqm), 1)} m²
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Base
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.baseRenovationCost)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Subtotale
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.subtotal)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(result.totalEstimatedCost)}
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
            La stima non sostituisce un computo metrico o un preventivo
            professionale. Prezzi locali, materiali, pratiche, progettazione,
            IVA, imprevisti strutturali e condizioni del cantiere possono
            cambiare sensibilmente il costo reale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}