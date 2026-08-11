"use client";

import { FormEvent, useState } from "react";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

const faqItems = [
  {
    question: "I prezzi mostrati saranno aggiornati?",
    answer:
      "Sì. La versione completa dovrà interrogare servizi esterni al momento della ricerca, così da mostrare opzioni e prezzi disponibili per le date inserite.",
  },
  {
    question: "Confronterà solo gli aerei?",
    answer:
      "No. L'obiettivo è confrontare nello stesso strumento voli, treni e pullman quando sono disponibili per la tratta cercata.",
  },
  {
    question: "Vyqur venderà direttamente i biglietti?",
    answer:
      "No. Lo strumento è pensato per confrontare le opzioni e poi indirizzare l'utente verso il sito o il partner dal quale può acquistare.",
  },
  {
    question: "Quale risultato verrà mostrato per primo?",
    answer:
      "L'obiettivo è ordinare le alternative principalmente per prezzo, lasciando comunque visibili durata, mezzo e fornitore.",
  },
];

export default function TrovaViaggioEconomicoPage() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [passengers, setPassengers] = useState("");

  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  function search(event?: FormEvent) {
    event?.preventDefault();

    if (!origin.trim()) {
      setError("Inserisci la città di partenza.");
      setSearched(false);
      return;
    }

    if (!destination.trim()) {
      setError("Inserisci la destinazione.");
      setSearched(false);
      return;
    }

    if (!departureDate) {
      setError("Inserisci la data di partenza.");
      setSearched(false);
      return;
    }

    const passengersNumber = Number(passengers);

    if (
      !Number.isInteger(passengersNumber) ||
      passengersNumber < 1 ||
      passengersNumber > 9
    ) {
      setError("Inserisci un numero di passeggeri compreso tra 1 e 9.");
      setSearched(false);
      return;
    }

    if (returnDate && returnDate < departureDate) {
      setError("La data di ritorno non può precedere quella di partenza.");
      setSearched(false);
      return;
    }

    setError("");
    setSearched(true);
  }

  function reset() {
    setOrigin("");
    setDestination("");
    setDepartureDate("");
    setReturnDate("");
    setPassengers("");
    setError("");
    setSearched(false);
  }

  return (
    <ToolTemplate
      category="Viaggi"
      categoryHref="/viaggi"
      icon="🎫"
      title="Trova il viaggio più economico"
      description="Inserisci partenza, destinazione e date per confrontare le alternative di viaggio più convenienti."
      currentToolId="trova-viaggio-economico"
      badge="Comparatore"
      secondaryBadge="Prezzi live"
      faqItems={faqItems}
    >
      <Alert title="Strumento in preparazione" icon="🧪" variant="info">
        <p>
          L'interfaccia del comparatore è pronta. Il prossimo passaggio sarà
          collegarla ai servizi esterni che forniranno prezzi e disponibilità
          reali di voli, treni e pullman.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Cerca il viaggio"
          description="Inserisci tratta, date e numero di passeggeri."
        >
          <form onSubmit={search}>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-black text-slate-950">
                  Partenza
                </label>

                <input
                  type="text"
                  value={origin}
                  onChange={(event) => setOrigin(event.target.value)}
                  placeholder="Es. Roma"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-slate-950">
                  Destinazione
                </label>

                <input
                  type="text"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder="Es. Milano"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-slate-950">
                  Data di partenza
                </label>

                <input
                  type="text"
                  value={departureDate}
                  onChange={(event) => setDepartureDate(event.target.value)}
                  placeholder="Es. 20/08/2026"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-slate-950">
                  Data di ritorno
                </label>

                <input
                  type="text"
                  value={returnDate}
                  onChange={(event) => setReturnDate(event.target.value)}
                  placeholder="Facoltativa · Es. 25/08/2026"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-black text-slate-950">
                  Passeggeri
                </label>

                <input
                  type="text"
                  inputMode="numeric"
                  value={passengers}
                  onChange={(event) => setPassengers(event.target.value)}
                  placeholder="Es. 1"
                  className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />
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
              onCalculate={() => search()}
              onReset={reset}
              calculateLabel="Cerca il viaggio più economico"
            />
          </form>
        </ToolFormCard>
      </div>

      {searched && (
        <section className="mt-8">
          <Card variant="highlighted">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-blue-700">
              Ricerca pronta per il collegamento live
            </p>

            <h2 className="mt-3 text-2xl font-black text-slate-950">
              {origin} → {destination}
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Il modulo ha raccolto correttamente la ricerca. Non mostriamo
              prezzi inventati: i risultati compariranno qui quando
              collegheremo le API reali di voli, treni e pullman.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-5">
                <p className="text-2xl">✈️</p>
                <p className="mt-3 font-black text-slate-950">Voli</p>
                <p className="mt-1 text-sm text-slate-700">
                  Prezzo, durata e sito di acquisto.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5">
                <p className="text-2xl">🚆</p>
                <p className="mt-3 font-black text-slate-950">Treni</p>
                <p className="mt-1 text-sm text-slate-700">
                  Prezzo, durata e operatore.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5">
                <p className="text-2xl">🚌</p>
                <p className="mt-3 font-black text-slate-950">Pullman</p>
                <p className="mt-1 text-sm text-slate-700">
                  Prezzo, durata e operatore.
                </p>
              </div>
            </div>
          </Card>
        </section>
      )}
    </ToolTemplate>
  );
}