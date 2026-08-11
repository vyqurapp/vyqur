"use client";

import { useState } from "react";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

type Tone = "professionale" | "cordiale" | "semplice" | "diretto";

const faqItems = [
  {
    question: "Vyqur invierà direttamente l'email?",
    answer:
      "No. Lo strumento preparerà una bozza che potrai rileggere, modificare e copiare prima di inviarla.",
  },
  {
    question: "Posso scegliere il tono?",
    answer:
      "Sì. Puoi indicare se vuoi un tono professionale, cordiale, semplice o diretto.",
  },
  {
    question: "L'AI inventerà dettagli mancanti?",
    answer:
      "L'obiettivo è evitare di aggiungere informazioni non fornite come se fossero certe. Se manca un dettaglio importante, la bozza dovrebbe restare generica oppure segnalarlo.",
  },
  {
    question: "Il testo sarà sempre perfetto?",
    answer:
      "No. Una bozza generata dall'AI va sempre riletta prima dell'uso.",
  },
];

export default function ScriviEmailPage() {
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [goal, setGoal] = useState("");
  const [context, setContext] = useState("");
  const [tone, setTone] = useState<Tone>("professionale");
  const [senderName, setSenderName] = useState("");

  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  function prepare() {
    if (!goal.trim()) {
      setError("Scrivi cosa vuoi ottenere con l'email.");
      setSearched(false);
      return;
    }

    setError("");
    setSearched(true);
  }

  function reset() {
    setRecipient("");
    setSubject("");
    setGoal("");
    setContext("");
    setTone("professionale");
    setSenderName("");
    setSearched(false);
    setError("");
  }

  return (
    <ToolTemplate
      category="AI"
      categoryHref="/ai"
      icon="✉️"
      title="Scrivi email"
      description="Inserisci obiettivo, contesto e tono per preparare una bozza di email chiara e adatta alla situazione."
      currentToolId="scrivi-email"
      badge="AI"
      secondaryBadge="Email"
      faqItems={faqItems}
    >
      <Alert title="Bozza da rileggere" icon="ℹ️" variant="info">
        <p>
          Lo strumento sarà pensato per generare una prima bozza, non per
          inviare automaticamente messaggi al posto tuo.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Cosa vuoi scrivere?"
          description="Dai all'AI il contesto necessario per costruire una buona email."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Destinatario
              </label>

              <input
                type="text"
                value={recipient}
                onChange={(event) => setRecipient(event.target.value)}
                placeholder="Es. Responsabile ufficio"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Oggetto
              </label>

              <input
                type="text"
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                placeholder="Es. Richiesta informazioni"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Tono
              </label>

              <select
                value={tone}
                onChange={(event) => setTone(event.target.value as Tone)}
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                <option value="professionale">Professionale</option>
                <option value="cordiale">Cordiale</option>
                <option value="semplice">Semplice</option>
                <option value="diretto">Diretto</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Firma
              </label>

              <input
                type="text"
                value={senderName}
                onChange={(event) => setSenderName(event.target.value)}
                placeholder="Es. Maurizio"
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm font-black text-slate-950">
              Cosa vuoi ottenere?
            </label>

            <textarea
              value={goal}
              onChange={(event) => setGoal(event.target.value)}
              placeholder="Es. Voglio chiedere di spostare un appuntamento da lunedì a mercoledì."
              rows={5}
              className="w-full resize-y rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm font-black text-slate-950">
              Contesto aggiuntivo
            </label>

            <textarea
              value={context}
              onChange={(event) => setContext(event.target.value)}
              placeholder="Es. L'appuntamento era già stato confermato, ma ho avuto un imprevisto di lavoro."
              rows={5}
              className="w-full resize-y rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            />
          </div>

          {error && (
            <div className="mt-7">
              <Alert
                title="Manca un'informazione"
                icon="⚠️"
                variant="danger"
              >
                <p>{error}</p>
              </Alert>
            </div>
          )}

          <ToolActions
            onCalculate={prepare}
            onReset={reset}
            calculateLabel="Genera email"
          />
        </ToolFormCard>
      </div>

      {searched && (
        <section className="mt-8">
          <Card variant="highlighted">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-blue-700">
              Collegamento AI da completare
            </p>

            <h2 className="mt-3 text-2xl font-black text-slate-950">
              Il modulo è pronto
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Vyqur ha raccolto destinatario, obiettivo, contesto e tono. Non
              mostriamo una falsa email generata: il testo comparirà qui quando
              collegheremo il modello AI al backend del sito.
            </p>

            <div className="mt-6 rounded-2xl bg-white p-5">
              <p className="text-sm font-black uppercase tracking-[0.14em] text-slate-600">
                Anteprima richiesta
              </p>

              <p className="mt-3 text-slate-950">
                <strong>Destinatario:</strong>{" "}
                {recipient.trim() || "Non specificato"}
              </p>

              <p className="mt-2 text-slate-950">
                <strong>Oggetto:</strong>{" "}
                {subject.trim() || "Da generare"}
              </p>

              <p className="mt-2 text-slate-950">
                <strong>Tono:</strong> {tone}
              </p>

              <p className="mt-2 text-slate-950">
                <strong>Obiettivo:</strong> {goal}
              </p>

              {context.trim() && (
                <p className="mt-2 text-slate-950">
                  <strong>Contesto:</strong> {context}
                </p>
              )}

              {senderName.trim() && (
                <p className="mt-2 text-slate-950">
                  <strong>Firma:</strong> {senderName}
                </p>
              )}
            </div>
          </Card>
        </section>
      )}
    </ToolTemplate>
  );
}