"use client";

import { useState } from "react";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolResultsSection from "../../../components/tool-template/ToolResultsSection";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

import { formattaEuro, formattaNumero } from "../../../lib/formatters";

import {
  calculateQuote,
  type QuoteItem,
  type QuoteResult,
} from "./calculator";

type EditableItem = {
  description: string;
  quantity: string;
  unitPrice: string;
};

const faqItems = [
  {
    question: "Posso aggiungere più voci?",
    answer:
      "Sì. Puoi aggiungere tutte le righe che ti servono e rimuovere quelle non necessarie.",
  },
  {
    question: "Lo sconto viene applicato prima dell'IVA?",
    answer:
      "Sì. Il calcolatore applica lo sconto al subtotale e calcola poi l'IVA sull'imponibile risultante.",
  },
  {
    question: "Il preventivo ha valore fiscale automatico?",
    answer:
      "No. È un documento di supporto. Requisiti fiscali, legali e formali dipendono dal caso concreto e vanno verificati.",
  },
  {
    question: "Posso stampare il risultato?",
    answer:
      "Sì. Il riepilogo è pensato per essere leggibile anche in stampa. In seguito potremo aggiungere un'esportazione PDF dedicata.",
  },
];

function parseNumber(value: string) {
  const normalized = value.trim().replace(",", ".");

  if (!normalized) {
    return 0;
  }

  const parsed = Number(normalized);

  return Number.isFinite(parsed) ? parsed : NaN;
}

export default function PreventivoPage() {
  const [businessName, setBusinessName] = useState("");
  const [businessDetails, setBusinessDetails] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientDetails, setClientDetails] = useState("");
  const [quoteNumber, setQuoteNumber] = useState("");
  const [quoteDate, setQuoteDate] = useState("");

  const [items, setItems] = useState<EditableItem[]>([
    {
      description: "",
      quantity: "",
      unitPrice: "",
    },
  ]);

  const [vatRate, setVatRate] = useState("22");
  const [discountPercent, setDiscountPercent] = useState("");
  const [notes, setNotes] = useState("");

  const [result, setResult] = useState<QuoteResult | null>(null);
  const [error, setError] = useState("");

  function updateItem(
    index: number,
    field: keyof EditableItem,
    value: string
  ) {
    setItems((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  }

  function addItem() {
    setItems((current) => [
      ...current,
      {
        description: "",
        quantity: "",
        unitPrice: "",
      },
    ]);
  }

  function removeItem(index: number) {
    setItems((current) => {
      if (current.length === 1) {
        return current;
      }

      return current.filter((_, itemIndex) => itemIndex !== index);
    });
  }

  function calculate() {
    try {
      const normalizedItems: QuoteItem[] = items.map((item) => {
        const quantity = parseNumber(item.quantity);
        const unitPrice = parseNumber(item.unitPrice);

        if (!item.description.trim()) {
          throw new Error("Inserisci una descrizione per ogni voce.");
        }

        if (!Number.isFinite(quantity) || quantity <= 0) {
          throw new Error("Inserisci una quantità valida maggiore di zero.");
        }

        if (!Number.isFinite(unitPrice) || unitPrice < 0) {
          throw new Error("Inserisci un prezzo unitario valido.");
        }

        return {
          description: item.description.trim(),
          quantity,
          unitPrice,
        };
      });

      const parsedVatRate = parseNumber(vatRate);
      const parsedDiscount = parseNumber(discountPercent);

      if (!Number.isFinite(parsedVatRate) || parsedVatRate < 0) {
        throw new Error("Inserisci un'aliquota IVA valida.");
      }

      if (
        !Number.isFinite(parsedDiscount) ||
        parsedDiscount < 0 ||
        parsedDiscount > 100
      ) {
        throw new Error("Lo sconto deve essere compreso tra 0 e 100%.");
      }

      const nextResult = calculateQuote({
        items: normalizedItems,
        vatRate: parsedVatRate,
        discountPercent: parsedDiscount,
      });

      setResult(nextResult);
      setError("");
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il preventivo."
      );
      setResult(null);
    }
  }

  function reset() {
    setBusinessName("");
    setBusinessDetails("");
    setClientName("");
    setClientDetails("");
    setQuoteNumber("");
    setQuoteDate("");
    setItems([
      {
        description: "",
        quantity: "",
        unitPrice: "",
      },
    ]);
    setVatRate("22");
    setDiscountPercent("");
    setNotes("");
    setResult(null);
    setError("");
  }

  function printQuote() {
    window.print();
  }

  return (
    <ToolTemplate
      category="Documenti"
      categoryHref="/documenti"
      icon="🧾"
      title="Generatore preventivo"
      description="Crea un preventivo ordinato con cliente, voci, quantità, prezzi, sconto, IVA e totale finale."
      currentToolId="preventivo"
      badge="Documenti"
      secondaryBadge="Preventivo"
      faqItems={faqItems}
    >
      <Alert title="Controlla sempre il documento" icon="ℹ️" variant="info">
        <p>
          Vyqur organizza i dati e calcola i totali. Prima di consegnare o
          inviare il preventivo, verifica che dati fiscali, aliquote e condizioni
          siano corretti per il tuo caso.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del preventivo"
          description="Inserisci i dati principali, poi aggiungi le singole voci."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <TextInput
              label="Nome attività / professionista"
              value={businessName}
              onChange={setBusinessName}
              placeholder="Es. Rossi Impianti"
            />

            <TextInput
              label="Cliente"
              value={clientName}
              onChange={setClientName}
              placeholder="Es. Mario Bianchi"
            />

            <TextInput
              label="Numero preventivo"
              value={quoteNumber}
              onChange={setQuoteNumber}
              placeholder="Es. 2026-015"
            />

            <TextInput
              label="Data"
              value={quoteDate}
              onChange={setQuoteDate}
              placeholder="Es. 11/08/2026"
            />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <TextArea
              label="Dati attività"
              value={businessDetails}
              onChange={setBusinessDetails}
              placeholder="Es. indirizzo, P.IVA, telefono, email"
            />

            <TextArea
              label="Dati cliente"
              value={clientDetails}
              onChange={setClientDetails}
              placeholder="Es. indirizzo, codice fiscale, email"
            />
          </div>

          <div className="mt-10">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-black text-slate-950">
                  Voci del preventivo
                </h3>
                <p className="mt-1 text-sm leading-6 text-slate-700">
                  Inserisci descrizione, quantità e prezzo unitario.
                </p>
              </div>

              <button
                type="button"
                onClick={addItem}
                className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:bg-slate-800"
              >
                + Aggiungi voce
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {items.map((item, index) => (
                <Card key={index} variant="soft">
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-black text-slate-950">
                      Voce {index + 1}
                    </p>

                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeItem(index)}
                        className="text-sm font-black text-red-600 transition hover:text-red-700"
                      >
                        Rimuovi
                      </button>
                    )}
                  </div>

                  <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_0.7fr_0.9fr]">
                    <TextInput
                      label="Descrizione"
                      value={item.description}
                      onChange={(value) =>
                        updateItem(index, "description", value)
                      }
                      placeholder="Es. Installazione climatizzatore"
                    />

                    <TextInput
                      label="Quantità"
                      value={item.quantity}
                      onChange={(value) =>
                        updateItem(index, "quantity", value)
                      }
                      placeholder="Es. 1"
                      inputMode="decimal"
                    />

                    <MoneyInput
                      label="Prezzo unitario"
                      value={item.unitPrice}
                      onChange={(value) =>
                        updateItem(index, "unitPrice", value)
                      }
                      placeholder="Es. 450"
                    />
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <PercentInput
              label="IVA"
              value={vatRate}
              onChange={setVatRate}
              placeholder="Es. 22"
            />

            <PercentInput
              label="Sconto"
              value={discountPercent}
              onChange={setDiscountPercent}
              placeholder="Es. 10"
            />
          </div>

          <div className="mt-6">
            <TextArea
              label="Note"
              value={notes}
              onChange={setNotes}
              placeholder="Es. preventivo valido 30 giorni, tempi di consegna, condizioni di pagamento..."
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
            calculateLabel="Genera preventivo"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Totale preventivo"
            title={formattaEuro(result.total)}
            description="Riepilogo calcolato in base alle voci, allo sconto e all'IVA inseriti."
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryBox
                label="Subtotale"
                value={formattaEuro(result.subtotal)}
              />

              <SummaryBox
                label="Sconto"
                value={formattaEuro(result.discountAmount)}
              />

              <SummaryBox
                label="IVA"
                value={formattaEuro(result.vatAmount)}
              />

              <SummaryBox
                label="Totale"
                value={formattaEuro(result.total)}
                highlighted
              />
            </div>
          </ToolResultsSection>

          <section className="mt-8 print:mt-0">
            <Card className="print:border-0 print:shadow-none" variant="default">
              <div className="flex flex-col gap-8 border-b border-slate-200 pb-8 sm:flex-row sm:justify-between">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.16em] text-blue-600">
                    Preventivo
                  </p>

                  <h2 className="mt-3 text-3xl font-black text-slate-950">
                    {businessName.trim() || "Attività / Professionista"}
                  </h2>

                  {businessDetails.trim() && (
                    <p className="mt-3 max-w-xl whitespace-pre-line leading-7 text-slate-700">
                      {businessDetails}
                    </p>
                  )}
                </div>

                <div className="sm:text-right">
                  <p className="font-black text-slate-950">
                    N. {quoteNumber.trim() || "—"}
                  </p>
                  <p className="mt-2 text-slate-700">
                    Data: {quoteDate.trim() || "—"}
                  </p>
                </div>
              </div>

              <div className="grid gap-8 border-b border-slate-200 py-8 md:grid-cols-2">
                <div>
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                    Cliente
                  </p>

                  <p className="mt-3 text-xl font-black text-slate-950">
                    {clientName.trim() || "Cliente non specificato"}
                  </p>

                  {clientDetails.trim() && (
                    <p className="mt-2 whitespace-pre-line leading-7 text-slate-700">
                      {clientDetails}
                    </p>
                  )}
                </div>

                <div className="md:text-right">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                    Totale preventivo
                  </p>

                  <p className="mt-3 text-4xl font-black text-blue-600">
                    {formattaEuro(result.total)}
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto py-8">
                <table className="w-full min-w-[700px] border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-left">
                      <th className="pb-4 pr-4 text-sm font-black uppercase tracking-[0.12em] text-slate-600">
                        Descrizione
                      </th>
                      <th className="pb-4 px-4 text-right text-sm font-black uppercase tracking-[0.12em] text-slate-600">
                        Quantità
                      </th>
                      <th className="pb-4 px-4 text-right text-sm font-black uppercase tracking-[0.12em] text-slate-600">
                        Prezzo
                      </th>
                      <th className="pb-4 pl-4 text-right text-sm font-black uppercase tracking-[0.12em] text-slate-600">
                        Totale
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {result.items.map((item, index) => (
                      <tr
                        key={`${item.description}-${index}`}
                        className="border-b border-slate-100"
                      >
                        <td className="py-5 pr-4 font-semibold text-slate-950">
                          {item.description}
                        </td>
                        <td className="px-4 py-5 text-right text-slate-800">
                          {formattaNumero(item.quantity, 2)}
                        </td>
                        <td className="px-4 py-5 text-right text-slate-800">
                          {formattaEuro(item.unitPrice)}
                        </td>
                        <td className="py-5 pl-4 text-right font-black text-slate-950">
                          {formattaEuro(item.lineTotal)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="ml-auto max-w-md space-y-3 border-t border-slate-200 pt-6">
                <SummaryRow
                  label="Subtotale"
                  value={formattaEuro(result.subtotal)}
                />

                {result.discountAmount > 0 && (
                  <SummaryRow
                    label={`Sconto ${
                      discountPercent.trim() || "0"
                    }%`}
                    value={`- ${formattaEuro(result.discountAmount)}`}
                  />
                )}

                <SummaryRow
                  label="Imponibile"
                  value={formattaEuro(result.taxableAmount)}
                />

                <SummaryRow
                  label={`IVA ${vatRate.trim() || "0"}%`}
                  value={formattaEuro(result.vatAmount)}
                />

                <div className="flex items-center justify-between border-t border-slate-300 pt-4">
                  <span className="text-lg font-black text-slate-950">
                    Totale
                  </span>
                  <span className="text-2xl font-black text-blue-600">
                    {formattaEuro(result.total)}
                  </span>
                </div>
              </div>

              {notes.trim() && (
                <div className="mt-8 border-t border-slate-200 pt-6">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                    Note
                  </p>

                  <p className="mt-3 whitespace-pre-line leading-7 text-slate-800">
                    {notes}
                  </p>
                </div>
              )}
            </Card>

            <button
              type="button"
              onClick={printQuote}
              className="mt-6 w-full rounded-2xl bg-slate-950 px-6 py-4 text-base font-black text-white transition hover:bg-slate-800 print:hidden sm:w-auto"
            >
              🖨️ Stampa preventivo
            </button>
          </section>

          <div className="mt-8">
            <Alert title="Documento da verificare" icon="⚠️" variant="warning">
              <p>
                Il preventivo viene costruito usando i dati inseriti. Prima
                dell'uso reale controlla dati fiscali, IVA, condizioni di
                pagamento, validità dell'offerta e qualsiasi requisito
                applicabile alla tua attività.
              </p>
            </Alert>
          </div>
        </>
      )}
    </ToolTemplate>
  );
}

function TextInput({
  label,
  value,
  onChange,
  placeholder,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  inputMode?: "text" | "numeric" | "decimal";
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-950">
        {label}
      </label>

      <input
        type="text"
        inputMode={inputMode ?? "text"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </div>
  );
}

function TextArea({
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

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full resize-y rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />
    </div>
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

function PercentInput({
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
          %
        </span>
      </div>
    </div>
  );
}

function SummaryBox({
  label,
  value,
  highlighted = false,
}: {
  label: string;
  value: string;
  highlighted?: boolean;
}) {
  return (
    <Card variant={highlighted ? "highlighted" : "soft"}>
      <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
        {label}
      </p>

      <p
        className={`mt-3 text-2xl font-black ${
          highlighted ? "text-blue-600" : "text-slate-950"
        }`}
      >
        {value}
      </p>
    </Card>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center justify-between gap-6">
      <span className="text-slate-700">{label}</span>
      <span className="font-black text-slate-950">{value}</span>
    </div>
  );
}
