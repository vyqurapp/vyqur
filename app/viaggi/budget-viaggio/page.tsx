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
  formattaEuro,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateTravelBudget,
  type TravelBudgetResult,
} from "./calculator";

const faqItems = [
  {
    question: "Devo inserire i costi totali o per persona?",
    answer:
      "Inserisci i costi complessivi del viaggio. Il calcolatore dividerà poi automaticamente il totale per il numero di persone.",
  },
  {
    question: "Il costo al giorno è per tutto il gruppo?",
    answer:
      "Sì. Il costo al giorno rappresenta la spesa media giornaliera complessiva. Viene mostrato anche il costo medio per persona al giorno.",
  },
  {
    question: "Posso lasciare vuote alcune voci?",
    answer:
      "Sì. Se una spesa non è prevista, puoi lasciarla vuota e verrà considerata pari a zero.",
  },
  {
    question: "Il risultato è un preventivo reale?",
    answer:
      "No. È una stima basata sugli importi che inserisci. I prezzi effettivi possono cambiare.",
  },
];

export default function BudgetViaggioPage() {
  const [people, setPeople] = useState("");
  const [days, setDays] = useState("");

  const [transportCost, setTransportCost] = useState("");
  const [accommodationCost, setAccommodationCost] = useState("");
  const [foodCost, setFoodCost] = useState("");
  const [activitiesCost, setActivitiesCost] = useState("");
  const [localTransportCost, setLocalTransportCost] = useState("");
  const [extraCost, setExtraCost] = useState("");

  const [result, setResult] = useState<TravelBudgetResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const parsedPeople = numeroPositivo(people);
    const parsedDays = numeroPositivo(days);

    if (parsedPeople === null) {
      setError("Inserisci un numero di persone maggiore di zero.");
      setResult(null);
      return;
    }

    if (parsedDays === null) {
      setError("Inserisci un numero di giorni maggiore di zero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateTravelBudget({
        people: parsedPeople,
        days: parsedDays,
        transportCost: numeroNonNegativo(transportCost),
        accommodationCost: numeroNonNegativo(accommodationCost),
        foodCost: numeroNonNegativo(foodCost),
        activitiesCost: numeroNonNegativo(activitiesCost),
        localTransportCost: numeroNonNegativo(localTransportCost),
        extraCost: numeroNonNegativo(extraCost),
      });

      setResult(nextResult);
      setError("");
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il budget."
      );
      setResult(null);
    }
  }

  function reset() {
    setPeople("");
    setDays("");
    setTransportCost("");
    setAccommodationCost("");
    setFoodCost("");
    setActivitiesCost("");
    setLocalTransportCost("");
    setExtraCost("");
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Viaggi"
      categoryHref="/viaggi"
      icon="💰"
      title="Budget viaggio"
      description="Stima il costo complessivo del viaggio e scopri quanto spenderai in media per persona e per giorno."
      currentToolId="budget-viaggio"
      badge="Budget"
      secondaryBadge="Viaggi"
      faqItems={faqItems}
    >
      <Alert title="Come compilare il budget" icon="ℹ️" variant="info">
        <p>
          Inserisci i costi complessivi del viaggio, non quelli per persona.
          Vyqur farà automaticamente le divisioni per il numero di viaggiatori
          e per i giorni.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del viaggio"
          description="Inserisci persone, durata e principali voci di spesa."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Numero di persone
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={people}
                onChange={(event) => setPeople(event.target.value)}
                placeholder="Es. 2"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Giorni di viaggio
              </label>

              <input
                type="text"
                inputMode="numeric"
                value={days}
                onChange={(event) => setDays(event.target.value)}
                placeholder="Es. 7"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-black text-slate-950">
              Spese del viaggio
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-700">
              Inserisci il totale previsto per ogni voce. Puoi lasciare vuoto
              ciò che non ti serve.
            </p>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <MoneyInput
              label="Trasporto principale"
              value={transportCost}
              onChange={setTransportCost}
              placeholder="Es. 250"
            />

            <MoneyInput
              label="Alloggio"
              value={accommodationCost}
              onChange={setAccommodationCost}
              placeholder="Es. 600"
            />

            <MoneyInput
              label="Cibo"
              value={foodCost}
              onChange={setFoodCost}
              placeholder="Es. 300"
            />

            <MoneyInput
              label="Attività e visite"
              value={activitiesCost}
              onChange={setActivitiesCost}
              placeholder="Es. 150"
            />

            <MoneyInput
              label="Trasporti locali"
              value={localTransportCost}
              onChange={setLocalTransportCost}
              placeholder="Es. 80"
            />

            <MoneyInput
              label="Extra"
              value={extraCost}
              onChange={setExtraCost}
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
            calculateLabel="Calcola il budget"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Budget totale stimato"
            title={formattaEuro(result.totalCost)}
            description={`Circa ${formattaEuro(
              result.costPerPerson
            )} per persona per l'intero viaggio.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Totale viaggio"
                value={formattaEuro(result.totalCost)}
                icon="💰"
                highlighted
              />

              <SummaryCard
                title="Per persona"
                value={formattaEuro(result.costPerPerson)}
                icon="👤"
              />

              <SummaryCard
                title="Al giorno"
                value={formattaEuro(result.costPerDay)}
                icon="📅"
              />

              <SummaryCard
                title="Persona / giorno"
                value={formattaEuro(result.costPerPersonPerDay)}
                icon="🧳"
              />
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Dove va il budget
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <BudgetCard
                title="Trasporto principale"
                value={result.breakdown.transport}
                icon="✈️"
              />

              <BudgetCard
                title="Alloggio"
                value={result.breakdown.accommodation}
                icon="🏨"
              />

              <BudgetCard
                title="Cibo"
                value={result.breakdown.food}
                icon="🍽️"
              />

              <BudgetCard
                title="Attività"
                value={result.breakdown.activities}
                icon="🎟️"
              />

              <BudgetCard
                title="Trasporti locali"
                value={result.breakdown.localTransport}
                icon="🚇"
              />

              <BudgetCard
                title="Extra"
                value={result.breakdown.extras}
                icon="🛍️"
              />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Riepilogo
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Trasporto + alloggio
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.fixedCosts)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Somma delle due voci principali considerate dal calcolatore.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Altre spese
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.variableCosts)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Cibo, attività, trasporti locali ed extra.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Alert title="Lettura del risultato" icon="💡" variant="info">
              <p>
                Per un viaggio di <strong>{days} giorni</strong> e{" "}
                <strong>{people} persone</strong>, il budget inserito equivale
                a circa{" "}
                <strong>{formattaEuro(result.costPerPersonPerDay)}</strong> a
                persona al giorno.
              </p>
            </Alert>
          </div>
        </>
      )}

      <div className="mt-8">
        <Alert title="È una stima" icon="⚠️" variant="warning">
          <p>
            Il risultato dipende dagli importi che inserisci. Prezzi di
            trasporto, alloggi, ristoranti e attività possono cambiare prima o
            durante il viaggio.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}

function MoneyInput({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-950">
        {label}
      </label>

      <div className="relative">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 pr-12 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
        />

        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center font-bold text-slate-600">
          €
        </span>
      </div>
    </div>
  );
}

function BudgetCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: string;
}) {
  return (
    <Card variant="soft">
      <p className="text-3xl">{icon}</p>

      <p className="mt-4 text-sm font-black uppercase tracking-[0.14em] text-slate-700">
        {title}
      </p>

      <p className="mt-2 text-2xl font-black text-slate-950">
        {formattaEuro(value)}
      </p>
    </Card>
  );
}