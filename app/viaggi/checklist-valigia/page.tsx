"use client";

import { useMemo, useState } from "react";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

import {
  generatePackingChecklist,
  type PackingResult,
  type Season,
  type TripType,
} from "./calculator";

const faqItems = [
  {
    question: "La checklist è definitiva?",
    answer:
      "No. È una base personalizzata in funzione dei dati inseriti. Puoi aggiungere o togliere elementi in base alle tue esigenze.",
  },
  {
    question: "La quantità di vestiti cambia con i giorni?",
    answer:
      "Sì. Il generatore adatta alcune quantità alla durata del viaggio e riduce i cambi necessari se indichi che avrai la possibilità di lavare i vestiti.",
  },
  {
    question: "Posso usarla per mare, montagna o lavoro?",
    answer:
      "Sì. La lista aggiunge elementi specifici in base al tipo di viaggio selezionato.",
  },
  {
    question: "La checklist tiene conto del meteo reale?",
    answer:
      "No. Per ora utilizza il clima che selezioni manualmente. In futuro potremo collegarla anche a dati meteo reali.",
  },
];

export default function ChecklistValigiaPage() {
  const [days, setDays] = useState("");
  const [tripType, setTripType] = useState<TripType>("citta");
  const [season, setSeason] = useState<Season>("mite");
  const [laundryAvailable, setLaundryAvailable] = useState(false);
  const [formalEvent, setFormalEvent] = useState(false);

  const [result, setResult] = useState<PackingResult | null>(null);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [error, setError] = useState("");

  function generate() {
    const parsedDays = Number(days.replace(",", "."));

    if (!Number.isFinite(parsedDays) || parsedDays <= 0) {
      setError("Inserisci un numero di giorni maggiore di zero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = generatePackingChecklist({
        days: parsedDays,
        tripType,
        season,
        laundryAvailable,
        formalEvent,
      });

      setResult(nextResult);
      setCheckedItems([]);
      setError("");
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile creare la checklist."
      );
      setResult(null);
    }
  }

  function reset() {
    setDays("");
    setTripType("citta");
    setSeason("mite");
    setLaundryAvailable(false);
    setFormalEvent(false);
    setResult(null);
    setCheckedItems([]);
    setError("");
  }

  function toggleItem(key: string) {
    setCheckedItems((current) =>
      current.includes(key)
        ? current.filter((item) => item !== key)
        : [...current, key]
    );
  }

  const progress = useMemo(() => {
    if (!result || result.totalItems === 0) {
      return 0;
    }

    return Math.round((checkedItems.length / result.totalItems) * 100);
  }, [checkedItems.length, result]);

  return (
    <ToolTemplate
      category="Viaggi"
      categoryHref="/viaggi"
      icon="🧳"
      title="Checklist valigia"
      description="Crea una lista personalizzata in base a durata, tipo di viaggio e clima."
      currentToolId="checklist-valigia"
      badge="Checklist"
      secondaryBadge="Viaggi"
      faqItems={faqItems}
    >
      <Alert title="Una base da personalizzare" icon="ℹ️" variant="info">
        <p>
          La checklist viene generata automaticamente, ma puoi adattarla alle
          tue abitudini, alla destinazione e alle esigenze personali.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del viaggio"
          description="Inserisci durata e caratteristiche principali della partenza."
        >
          <div className="grid gap-6 sm:grid-cols-2">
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

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Tipo di viaggio
              </label>

              <select
                value={tripType}
                onChange={(event) =>
                  setTripType(event.target.value as TripType)
                }
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                <option value="citta">Città</option>
                <option value="mare">Mare</option>
                <option value="montagna">Montagna</option>
                <option value="lavoro">Lavoro</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Clima previsto
              </label>

              <select
                value={season}
                onChange={(event) =>
                  setSeason(event.target.value as Season)
                }
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                <option value="caldo">Caldo</option>
                <option value="mite">Mite / variabile</option>
                <option value="freddo">Freddo</option>
              </select>
            </div>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <input
                type="checkbox"
                checked={laundryAvailable}
                onChange={(event) =>
                  setLaundryAvailable(event.target.checked)
                }
                className="mt-1 h-5 w-5 rounded border-slate-300"
              />

              <span>
                <span className="block font-black text-slate-950">
                  Posso lavare i vestiti
                </span>
                <span className="mt-1 block text-sm leading-6 text-slate-700">
                  Riduce il numero di cambi suggeriti nei viaggi più lunghi.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <input
                type="checkbox"
                checked={formalEvent}
                onChange={(event) =>
                  setFormalEvent(event.target.checked)
                }
                className="mt-1 h-5 w-5 rounded border-slate-300"
              />

              <span>
                <span className="block font-black text-slate-950">
                  Ho un evento elegante
                </span>
                <span className="mt-1 block text-sm leading-6 text-slate-700">
                  Aggiunge abito, scarpe e accessori dedicati.
                </span>
              </span>
            </label>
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
            onCalculate={generate}
            onReset={reset}
            calculateLabel="Crea la checklist"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <section className="mt-8">
            <Card variant="highlighted">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-blue-700">
                    Checklist generata
                  </p>

                  <h2 className="mt-2 text-3xl font-black text-slate-950">
                    {result.totalItems} elementi
                  </h2>

                  <p className="mt-2 text-slate-700">
                    Hai spuntato {checkedItems.length} elementi su{" "}
                    {result.totalItems}.
                  </p>
                </div>

                <div className="rounded-2xl bg-white px-6 py-4 text-center">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                    Completamento
                  </p>
                  <p className="mt-1 text-3xl font-black text-blue-600">
                    {progress}%
                  </p>
                </div>
              </div>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-white">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </Card>
          </section>

          <section className="mt-8 space-y-6">
            {result.sections.map((section, sectionIndex) => (
              <Card key={`${section.title}-${sectionIndex}`} variant="soft">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{section.icon}</span>

                  <div>
                    <h2 className="text-xl font-black text-slate-950">
                      {section.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-700">
                      {section.items.length} elementi
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {section.items.map((item, itemIndex) => {
                    const key = `${sectionIndex}-${itemIndex}-${item}`;
                    const checked = checkedItems.includes(key);

                    return (
                      <label
                        key={key}
                        className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition ${
                          checked
                            ? "border-blue-200 bg-blue-50"
                            : "border-slate-200 bg-white"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleItem(key)}
                          className="mt-1 h-5 w-5 rounded border-slate-300"
                        />

                        <span
                          className={`font-semibold ${
                            checked
                              ? "text-slate-500 line-through"
                              : "text-slate-950"
                          }`}
                        >
                          {item}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </Card>
            ))}
          </section>

          {progress === 100 && (
            <div className="mt-8">
              <Alert title="Valigia pronta" icon="✅" variant="success">
                <p>
                  Hai spuntato tutti gli elementi della checklist generata.
                </p>
              </Alert>
            </div>
          )}
        </>
      )}
    </ToolTemplate>
  );
}