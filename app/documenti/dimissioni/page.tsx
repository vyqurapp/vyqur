"use client";

import { useState } from "react";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

const faqItems = [
  {
    question: "Questa lettera sostituisce la procedura ufficiale di dimissioni?",
    answer:
      "No. In Italia le dimissioni volontarie, salvo eccezioni previste dalla normativa, devono essere comunicate con la procedura telematica ufficiale. Questo strumento crea solo una lettera di accompagnamento.",
  },
  {
    question: "Posso indicare l'ultimo giorno di lavoro?",
    answer:
      "Sì. Puoi inserire la data che vuoi comunicare, ma il preavviso effettivo dipende dal contratto applicato e dalla tua situazione.",
  },
  {
    question: "Posso stampare la lettera?",
    answer:
      "Sì. Dopo averla generata puoi usare il pulsante di stampa.",
  },
];

export default function DimissioniPage() {
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [companyAddress, setCompanyAddress] = useState("");
  const [role, setRole] = useState("");
  const [letterDate, setLetterDate] = useState("");
  const [lastWorkingDay, setLastWorkingDay] = useState("");
  const [noticeText, setNoticeText] = useState("");
  const [closingNote, setClosingNote] = useState("");

  const [generated, setGenerated] = useState(false);
  const [error, setError] = useState("");

  function generateLetter() {
    if (!fullName.trim()) {
      setError("Inserisci nome e cognome.");
      setGenerated(false);
      return;
    }

    if (!companyName.trim()) {
      setError("Inserisci il nome dell'azienda.");
      setGenerated(false);
      return;
    }

    if (!letterDate.trim()) {
      setError("Inserisci la data della lettera.");
      setGenerated(false);
      return;
    }

    if (!lastWorkingDay.trim()) {
      setError("Inserisci l'ultimo giorno di lavoro che vuoi comunicare.");
      setGenerated(false);
      return;
    }

    setError("");
    setGenerated(true);
  }

  function reset() {
    setFullName("");
    setAddress("");
    setCompanyName("");
    setCompanyAddress("");
    setRole("");
    setLetterDate("");
    setLastWorkingDay("");
    setNoticeText("");
    setClosingNote("");
    setGenerated(false);
    setError("");
  }

  function printLetter() {
    window.print();
  }

  return (
    <ToolTemplate
      category="Documenti"
      categoryHref="/documenti"
      icon="📄"
      title="Lettera di dimissioni"
      description="Prepara una lettera ordinata di accompagnamento alle dimissioni, pronta da rileggere e stampare."
      currentToolId="dimissioni"
      badge="Documenti"
      secondaryBadge="Dimissioni"
      faqItems={faqItems}
    >
      <Alert title="Attenzione alla procedura ufficiale" icon="⚠️" variant="warning">
        <p>
          Questa lettera non sostituisce la procedura telematica prevista per le
          dimissioni volontarie. Usala solo come comunicazione di accompagnamento
          verso il datore di lavoro.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Compila la lettera"
          description="Inserisci i dati principali e Vyqur preparerà una bozza ordinata."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <TextInput
              label="Nome e cognome"
              value={fullName}
              onChange={setFullName}
              placeholder="Es. Mario Rossi"
            />

            <TextInput
              label="Ruolo"
              value={role}
              onChange={setRole}
              placeholder="Es. Addetto manutenzione"
            />

            <TextInput
              label="Azienda"
              value={companyName}
              onChange={setCompanyName}
              placeholder="Es. Azienda S.p.A."
            />

            <TextInput
              label="Data della lettera"
              value={letterDate}
              onChange={setLetterDate}
              placeholder="Es. 11/08/2026"
            />

            <TextInput
              label="Ultimo giorno di lavoro"
              value={lastWorkingDay}
              onChange={setLastWorkingDay}
              placeholder="Es. 31/08/2026"
            />
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <TextArea
              label="Tuo indirizzo"
              value={address}
              onChange={setAddress}
              placeholder="Es. Via Roma 10, 00100 Roma"
            />

            <TextArea
              label="Indirizzo azienda"
              value={companyAddress}
              onChange={setCompanyAddress}
              placeholder="Es. Via Milano 20, 20100 Milano"
            />
          </div>

          <div className="mt-6">
            <TextArea
              label="Nota sul preavviso"
              value={noticeText}
              onChange={setNoticeText}
              placeholder="Facoltativo · Es. Il periodo di preavviso sarà rispettato secondo quanto previsto dal contratto applicato."
            />
          </div>

          <div className="mt-6">
            <TextArea
              label="Nota finale"
              value={closingNote}
              onChange={setClosingNote}
              placeholder="Facoltativo · Es. Ringrazio per l'esperienza professionale maturata."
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
            onCalculate={generateLetter}
            onReset={reset}
            calculateLabel="Genera lettera"
          />
        </ToolFormCard>
      </div>

      {generated && (
        <section className="mt-8 print:mt-0">
          <Card className="print:border-0 print:shadow-none" variant="default">
            <div className="space-y-1 text-slate-800">
              <p className="font-black text-slate-950">{fullName}</p>
              {address.trim() && (
                <p className="whitespace-pre-line">{address}</p>
              )}
            </div>

            <div className="mt-10 text-right text-slate-800">
              <p className="font-black text-slate-950">{companyName}</p>
              {companyAddress.trim() && (
                <p className="mt-1 whitespace-pre-line">{companyAddress}</p>
              )}
            </div>

            <p className="mt-10 text-right text-slate-700">
              {letterDate}
            </p>

            <div className="mt-10">
              <p className="font-black text-slate-950">
                Oggetto: comunicazione di dimissioni
              </p>

              <p className="mt-8 leading-8 text-slate-900">
                Con la presente, io sottoscritto/a <strong>{fullName}</strong>
                {role.trim() ? (
                  <>
                    , in qualità di <strong>{role}</strong>
                  </>
                ) : null}
                , comunico la mia volontà di rassegnare le dimissioni dal
                rapporto di lavoro con <strong>{companyName}</strong>.
              </p>

              <p className="mt-5 leading-8 text-slate-900">
                Indico come ultimo giorno di lavoro il{" "}
                <strong>{lastWorkingDay}</strong>.
              </p>

              {noticeText.trim() && (
                <p className="mt-5 whitespace-pre-line leading-8 text-slate-900">
                  {noticeText}
                </p>
              )}

              {closingNote.trim() && (
                <p className="mt-5 whitespace-pre-line leading-8 text-slate-900">
                  {closingNote}
                </p>
              )}

              <p className="mt-8 leading-8 text-slate-900">
                Cordiali saluti.
              </p>

              <div className="mt-12">
                <p className="text-slate-700">Firma</p>
                <div className="mt-10 w-64 border-b border-slate-400" />
                <p className="mt-2 font-semibold text-slate-950">
                  {fullName}
                </p>
              </div>
            </div>
          </Card>

          <button
            type="button"
            onClick={printLetter}
            className="mt-6 w-full rounded-2xl bg-slate-950 px-6 py-4 text-base font-black text-white print:hidden sm:w-auto"
          >
            🖨️ Stampa lettera
          </button>

          <div className="mt-8 print:hidden">
            <Alert title="Prima dell'uso" icon="ℹ️" variant="info">
              <p>
                Verifica sempre il preavviso previsto dal tuo contratto e usa
                la procedura ufficiale richiesta per rendere effettive le
                dimissioni.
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