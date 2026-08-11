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
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculatePainting,
  type PaintingResult,
} from "./calculator";

const faqItems = [
  {
    question: "Come viene calcolata la superficie da tinteggiare?",
    answer:
      "Il simulatore calcola l'area delle pareti, aggiunge il soffitto se selezionato e sottrae l'area di porte e finestre.",
  },
  {
    question: "Come vengono calcolati i litri di pittura?",
    answer:
      "La superficie netta viene moltiplicata per il numero di mani e divisa per la resa della pittura espressa in metri quadrati per litro.",
  },
  {
    question: "Il costo della manodopera è obbligatorio?",
    answer:
      "No. Se fai il lavoro da solo puoi lasciare il costo della manodopera a zero.",
  },
  {
    question: "Posso includere il soffitto?",
    answer:
      "Sì. Attiva l'opzione dedicata e la superficie del soffitto verrà aggiunta al calcolo.",
  },
  {
    question: "Il risultato sostituisce un preventivo professionale?",
    answer:
      "No. È una stima indicativa. Stato delle pareti, rasatura, fondo, numero reale di mani, materiali e difficoltà del lavoro possono modificare il costo effettivo.",
  },
];

export default function TinteggiaturaPage() {
  const [roomLength, setRoomLength] = useState("");
  const [roomWidth, setRoomWidth] = useState("");
  const [roomHeight, setRoomHeight] = useState("");

  const [doorsCount, setDoorsCount] = useState("");
  const [doorWidth, setDoorWidth] = useState("");
  const [doorHeight, setDoorHeight] = useState("");

  const [windowsCount, setWindowsCount] = useState("");
  const [windowWidth, setWindowWidth] = useState("");
  const [windowHeight, setWindowHeight] = useState("");

  const [paintCeiling, setPaintCeiling] = useState(true);

  const [coats, setCoats] = useState("");
  const [paintCoveragePerLiter, setPaintCoveragePerLiter] = useState("");
  const [paintPricePerLiter, setPaintPricePerLiter] = useState("");

  const [laborCostPerSqm, setLaborCostPerSqm] = useState("");
  const [otherCosts, setOtherCosts] = useState("");

  const [result, setResult] = useState<PaintingResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const length = numeroPositivo(roomLength);
    const width = numeroPositivo(roomWidth);
    const height = numeroPositivo(roomHeight);
    const coatsValue = numeroPositivo(coats);
    const coverage = numeroPositivo(paintCoveragePerLiter);

    if (length === null || width === null || height === null) {
      setError("Inserisci dimensioni della stanza maggiori di zero.");
      setResult(null);
      return;
    }

    if (coatsValue === null || !Number.isInteger(coatsValue)) {
      setError("Inserisci un numero intero valido di mani.");
      setResult(null);
      return;
    }

    if (coverage === null) {
      setError("Inserisci una resa della pittura maggiore di zero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculatePainting({
        roomLength: length,
        roomWidth: width,
        roomHeight: height,

        doorsCount: numeroNonNegativo(doorsCount),
        doorWidth: numeroNonNegativo(doorWidth),
        doorHeight: numeroNonNegativo(doorHeight),

        windowsCount: numeroNonNegativo(windowsCount),
        windowWidth: numeroNonNegativo(windowWidth),
        windowHeight: numeroNonNegativo(windowHeight),

        paintCeiling,

        coats: coatsValue,
        paintCoveragePerLiter: coverage,
        paintPricePerLiter: numeroNonNegativo(paintPricePerLiter),

        laborCostPerSqm: numeroNonNegativo(laborCostPerSqm),
        otherCosts: numeroNonNegativo(otherCosts),
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile stimare la tinteggiatura."
      );
      setResult(null);
    }
  }

  function reset() {
    setRoomLength("");
    setRoomWidth("");
    setRoomHeight("");

    setDoorsCount("");
    setDoorWidth("");
    setDoorHeight("");

    setWindowsCount("");
    setWindowWidth("");
    setWindowHeight("");

    setPaintCeiling(true);

    setCoats("");
    setPaintCoveragePerLiter("");
    setPaintPricePerLiter("");

    setLaborCostPerSqm("");
    setOtherCosts("");

    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Casa"
      categoryHref="/casa"
      icon="🎨"
      title="Calcola il costo della tinteggiatura"
      description="Stima superficie, litri di pittura e costo complessivo per tinteggiare una stanza."
      currentToolId="tinteggiatura"
      badge="Tinteggiatura"
      secondaryBadge="Preventivo"
      faqItems={faqItems}
    >
      <Alert title="Stima pratica" icon="ℹ️" variant="info">
        <p>
          Inserisci le dimensioni reali della stanza e la resa indicata sulla
          confezione della pittura per ottenere una stima più utile.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dimensioni della stanza"
          description="Inserisci lunghezza, larghezza e altezza."
        >
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ["Lunghezza", roomLength, setRoomLength],
              ["Larghezza", roomWidth, setRoomWidth],
              ["Altezza", roomHeight, setRoomHeight],
            ].map(([label, value, setter]) => (
              <div key={label as string}>
                <label className="mb-2 block text-sm font-black text-slate-950">
                  {label as string}
                </label>

                <div className="relative">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={value as string}
                    onChange={(event) =>
                      (setter as (value: string) => void)(event.target.value)
                    }
                    placeholder="Es. 4"
                    className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-12 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                  />

                  <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                    m
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Divider label="Porte e finestre" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Numero porte
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={doorsCount}
                onChange={(event) => setDoorsCount(event.target.value)}
                placeholder="Es. 1"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Larghezza porta
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={doorWidth}
                onChange={(event) => setDoorWidth(event.target.value)}
                placeholder="Es. 0,8"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Altezza porta
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={doorHeight}
                onChange={(event) => setDoorHeight(event.target.value)}
                placeholder="Es. 2,1"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Numero finestre
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={windowsCount}
                onChange={(event) => setWindowsCount(event.target.value)}
                placeholder="Es. 2"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Larghezza finestra
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={windowWidth}
                onChange={(event) => setWindowWidth(event.target.value)}
                placeholder="Es. 1,2"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Altezza finestra
              </label>
              <input
                type="text"
                inputMode="decimal"
                value={windowHeight}
                onChange={(event) => setWindowHeight(event.target.value)}
                placeholder="Es. 1,4"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <label className="mt-8 flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <input
              type="checkbox"
              checked={paintCeiling}
              onChange={(event) => setPaintCeiling(event.target.checked)}
              className="mt-1 h-5 w-5 rounded border-slate-300"
            />
            <span>
              <span className="block font-black text-slate-950">
                Includi il soffitto
              </span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">
                Aggiunge anche la superficie del soffitto al calcolo.
              </span>
            </span>
          </label>

          <div className="mt-8">
            <Divider label="Pittura e costi" />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Numero di mani
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={coats}
                onChange={(event) => setCoats(event.target.value)}
                placeholder="Es. 2"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Resa pittura
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={paintCoveragePerLiter}
                  onChange={(event) =>
                    setPaintCoveragePerLiter(event.target.value)
                  }
                  placeholder="Es. 10"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-20 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  m²/L
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Prezzo pittura
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={paintPricePerLiter}
                  onChange={(event) =>
                    setPaintPricePerLiter(event.target.value)
                  }
                  placeholder="Es. 8"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-16 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  €/L
                </span>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Manodopera
              </label>
              <div className="relative">
                <input
                  type="text"
                  inputMode="decimal"
                  value={laborCostPerSqm}
                  onChange={(event) =>
                    setLaborCostPerSqm(event.target.value)
                  }
                  placeholder="Es. 8"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-20 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
                <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
                  €/m²
                </span>
              </div>
            </div>

            <CurrencyInput
              label="Altri costi"
              value={otherCosts}
              onChange={setOtherCosts}
              placeholder="Es. 100"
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
            calculateLabel="Calcola il preventivo"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Costo totale stimato"
            title={formattaEuro(result.totalEstimatedCost)}
            description={`Circa ${formattaEuro(
              result.averageCostPerSqm
            )} per m² di superficie netta.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Superficie netta"
                value={`${formattaNumero(result.netPaintableArea, 1)} m²`}
                icon="📐"
              />

              <SummaryCard
                title="Pittura necessaria"
                value={`${formattaNumero(result.litersNeeded, 1)} L`}
                icon="🪣"
              />

              <SummaryCard
                title="Costo pittura"
                value={formattaEuro(result.paintCost)}
                icon="🎨"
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
                  La superficie netta da tinteggiare è circa{" "}
                  <strong>
                    {formattaNumero(result.netPaintableArea, 1)} m²
                  </strong>
                  . Con{" "}
                  <strong>
                    {formattaNumero(numeroNonNegativo(coats), 0)} mani
                  </strong>{" "}
                  servono circa{" "}
                  <strong>
                    {formattaNumero(result.litersNeeded, 1)} litri
                  </strong>{" "}
                  di pittura.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Dettaglio del preventivo
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Superficie
                </p>
                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaNumero(result.netPaintableArea, 1)} m²
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Pareti e soffitto selezionato, meno porte e finestre.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Manodopera
                </p>
                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.laborCost)}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Calcolata sulla superficie netta con il costo al m² inserito.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Costo medio
                </p>
                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaEuro(result.averageCostPerSqm)}/m²
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Comprende pittura, manodopera e altri costi.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo tinteggiatura" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Pareti
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.wallArea, 1)} m²
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Soffitto
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.ceilingArea, 1)} m²
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Pittura
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaNumero(result.litersNeeded, 1)} L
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
            Il calcolo non considera automaticamente rasatura, stuccatura,
            primer, protezioni, ponteggi, superfici irregolari, sprechi o
            differenze di assorbimento. Per lavori complessi confronta sempre
            più preventivi reali.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}