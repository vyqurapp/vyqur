"use client";

import { useState } from "react";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

import { formattaEuro } from "../../../lib/formatters";

const faqItems = [
  {
    question: "Questa ricevuta è un documento fiscale?",
    answer:
      "Non automaticamente. Lo strumento crea una ricevuta semplice e ordinata. Eventuali obblighi fiscali, marche da bollo, numerazione o altri requisiti dipendono dal caso concreto.",
  },
  {
    question: "Posso stamparla?",
    answer:
      "Sì. Dopo aver generato la ricevuta puoi usare il pulsante di stampa.",
  },
  {
    question: "Posso indicare il metodo di pagamento?",
    answer:
      "Sì. Puoi specificare contanti, bonifico, carta o un altro metodo.",
  },
  {
    question: "Posso aggiungere una nota?",
    answer:
      "Sì. È disponibile un campo libero per eventuali precisazioni.",
  },
];

function parseAmount(value: string) {
  const normalized = value.trim().replace(",", ".");
  const amount = Number(normalized);

  return Number.isFinite(amount) ? amount : NaN;
}

export default function RicevutaPage() {
  const [issuerName, setIssuerName] = useState("");
  const [issuerDetails, setIssuerDetails] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [recipientDetails, setRecipientDetails] = useState("");
  const [receiptNumber, setReceiptNumber] = useState("");
  const [date, setDate] = useState("");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [notes, setNotes] = useState("");

  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");

  function generateReceipt() {
    const parsedAmount = parseAmount(amount);

    if (!issuerName.trim()) {
      setError("Inserisci il nome di chi rilascia la ricevuta.");
      setGenerated(false);
      return;
    }

    if (!recipientName.trim()) {
      setError("Inserisci il nome di chi riceve la ricevuta.");
      setGenerated(false);
      return;
    }

    if (!date.trim()) {
      setError("Inserisci la data.");
      setGenerated(false);
      return;
    }

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError("Inserisci un importo valido maggiore di zero.");
      setGenerated(false);
      return;
    }

    if (!reason.trim()) {
      setError("Inserisci la causale del pagamento.");
      setGenerated(false);
      return;
    }

    setError("");
    setGenerated(true);
  }

  function reset() {
    setIssuerName("");
    setIssuerDetails("");
    setRecipientName("");
    setRecipientDetails("");
    setReceiptNumber("");
    setDate("");
    setAmount("");
    setReason("");
    setPaymentMethod("");
    setNotes("");
    setGenerated(false);
    setError("");
  }

  function printReceipt() {
    window.print();
  }

  const parsedAmount = parseAmount(amount);

  return (
    <ToolTemplate
      category="Documenti"
      categoryHref="/documenti"
      icon="💶"
      title="Ricevuta semplice"
      description="Compila una ricevuta ordinata con soggetti, importo, causale, data e metodo di pagamento."
      currentToolId="ricevuta"
      badge="Documenti"
      secondaryBadge="Ricevuta"
      faqItems={faqItems}
    >
      <Alert title="Modello semplice" icon="ℹ️" variant="info">
        <p>
          Questo strumento crea una ricevuta generica. Prima dell'uso reale
          verifica sempre se il tuo caso richiede elementi fiscali o formali
          aggiuntivi.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Compila la ricevuta"
          description="Inserisci i dati principali del pagamento."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <TextInput
              label="Rilasciata da"
              value={issuerName}
              onChange={setIssuerName}
              placeholder="Es. Mario Rossi"
            />

            <TextInput
              label="Ricevuta da"
              value={recipientName}
              onChange={setRecipientName}
              placeholder="Es. Luca Bianchi"
            />

            <TextInput
              label="Numero ricevuta"
              value={receiptNumber}
              onChange={setReceiptNumber}
              placeholder="Es. 001"
            />

            <TextInput
              label="Data"
              value={date}
              onChange={setDate}
              placeholder="Es. 11/08/2026"
            />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <TextArea
              label="Dati di chi rilascia"
              value={issuerDetails}
              onChange={setIssuerDetails}
              placeholder="Es. indirizzo, codice fiscale, contatti"
            />

            <TextArea
              label="Dati di chi riceve"
              value={recipientDetails}
              onChange={setRecipientDetails}
              placeholder="Es. indirizzo, codice fiscale, contatti"
            />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <MoneyInput
              label="Importo"
              value={amount}
              onChange={setAmount}
              placeholder="Es. 150"
            />

            <TextInput
              label="Metodo di pagamento"
              value={paymentMethod}
              onChange={setPaymentMethod}
              placeholder="Es. Bonifico"
            />
          </div>

          <div className="mt-6">
            <TextArea
              label="Causale"
              value={reason}
              onChange={setReason}
              placeholder="Es. pagamento per servizio di manutenzione"
            />
          </div>

          <div className="mt-6">
            <TextArea
              label="Note"
              value={notes}
              onChange={setNotes}
              placeholder="Es. pagamento ricevuto integralmente"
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
            onCalculate={generateReceipt}
            onReset={reset}
            calculateLabel="Genera ricevuta"
          />
        </ToolFormCard>
      </div>

      {generated && Number.isFinite(parsedAmount) && (
        <section className="mt-8 print:mt-0">
          <Card className="print:border-0 print:shadow-none" variant="default">
            <div className="flex flex-col gap-8 border-b border-slate-200 pb-8 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-blue-600">
                  Ricevuta
                </p>

                <h2 className="mt-3 text-3xl font-black text-slate-950">
                  {issuerName}
                </h2>

                {issuerDetails.trim() && (
                  <p className="mt-3 max-w-xl whitespace-pre-line leading-7 text-slate-700">
                    {issuerDetails}
                  </p>
                )}
              </div>

              <div className="sm:text-right">
                <p className="font-black text-slate-950">
                  N. {receiptNumber.trim() || "—"}
                </p>
                <p className="mt-2 text-slate-700">Data: {date}</p>
              </div>
            </div>

            <div className="grid gap-8 border-b border-slate-200 py-8 md:grid-cols-2">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                  Ricevuta da
                </p>

                <p className="mt-3 text-xl font-black text-slate-950">
                  {recipientName}
                </p>

                {recipientDetails.trim() && (
                  <p className="mt-2 whitespace-pre-line leading-7 text-slate-700">
                    {recipientDetails}
                  </p>
                )}
              </div>

              <div className="md:text-right">
                <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                  Importo ricevuto
                </p>

                <p className="mt-3 text-4xl font-black text-blue-600">
                  {formattaEuro(parsedAmount)}
                </p>
              </div>
            </div>

            <div className="py-8">
              <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                Causale
              </p>

              <p className="mt-3 text-lg leading-8 text-slate-950">
                {reason}
              </p>

              {paymentMethod.trim() && (
                <div className="mt-6">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                    Metodo di pagamento
                  </p>

                  <p className="mt-2 text-lg font-semibold text-slate-950">
                    {paymentMethod}
                  </p>
                </div>
              )}

              {notes.trim() && (
                <div className="mt-6">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                    Note
                  </p>

                  <p className="mt-2 whitespace-pre-line leading-7 text-slate-800">
                    {notes}
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 pt-8">
              <p className="text-sm text-slate-600">Firma</p>
              <div className="mt-10 w-64 border-b border-slate-400" />
            </div>
          </Card>

          <button
            type="button"
            onClick={printReceipt}
            className="mt-6 w-full rounded-2xl bg-slate-950 px-6 py-4 text-base font-black text-white transition hover:bg-slate-800 print:hidden sm:w-auto"
          >
            🖨️ Stampa ricevuta
          </button>

          <div className="mt-8 print:hidden">
            <Alert title="Verifica prima dell'uso" icon="⚠️" variant="warning">
              <p>
                Questa è una ricevuta semplice generata dai dati inseriti. Se
                deve essere usata in un contesto fiscale, professionale o
                contrattuale, verifica prima gli eventuali requisiti applicabili.
              </p>
            </Alert>
          </div>
        </section>
      )}
    </ToolTemplate>
  );
}

function TextInput({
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

      <input
        type="text"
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