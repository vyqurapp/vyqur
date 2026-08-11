"use client";

import Link from "next/link";
import { useState } from "react";

type ClasseAmbientale =
  | "Euro 0"
  | "Euro 1"
  | "Euro 2"
  | "Euro 3"
  | "Euro 4"
  | "Euro 5"
  | "Euro 6";

type UnitaPotenza = "kW" | "CV";

type Risultato = {
  potenzaKw: number;
  bolloBase: number;
  superbollo: number;
  totale: number;
  tariffaFino100: number;
  tariffaOltre100: number;
};

const regioni = [
  "Abruzzo",
  "Basilicata",
  "Calabria",
  "Campania",
  "Emilia-Romagna",
  "Friuli-Venezia Giulia",
  "Lazio",
  "Liguria",
  "Lombardia",
  "Marche",
  "Molise",
  "Piemonte",
  "Puglia",
  "Sardegna",
  "Sicilia",
  "Toscana",
  "Trentino-Alto Adige",
  "Umbria",
  "Valle d’Aosta",
  "Veneto",
];

const classiAmbientali: ClasseAmbientale[] = [
  "Euro 0",
  "Euro 1",
  "Euro 2",
  "Euro 3",
  "Euro 4",
  "Euro 5",
  "Euro 6",
];

const tariffeBase: Record<
  ClasseAmbientale,
  { fino100: number; oltre100: number }
> = {
  "Euro 0": { fino100: 3, oltre100: 4.5 },
  "Euro 1": { fino100: 2.9, oltre100: 4.35 },
  "Euro 2": { fino100: 2.8, oltre100: 4.2 },
  "Euro 3": { fino100: 2.7, oltre100: 4.05 },
  "Euro 4": { fino100: 2.58, oltre100: 3.87 },
  "Euro 5": { fino100: 2.58, oltre100: 3.87 },
  "Euro 6": { fino100: 2.58, oltre100: 3.87 },
};

export default function BolloPage() {
  const [regione, setRegione] = useState("Lazio");
  const [classe, setClasse] = useState<ClasseAmbientale>("Euro 6");
  const [potenza, setPotenza] = useState("");
  const [unitaPotenza, setUnitaPotenza] =
    useState<UnitaPotenza>("kW");
  const [annoCostruzione, setAnnoCostruzione] = useState("");
  const [risultato, setRisultato] = useState<Risultato | null>(null);
  const [errore, setErrore] = useState("");

  function convertiNumero(valore: string) {
    return Number(valore.replace(",", "."));
  }

  function calcola() {
    const potenzaInserita = convertiNumero(potenza);
    const anno = Number(annoCostruzione);
    const annoCorrente = new Date().getFullYear();

    if (!Number.isFinite(potenzaInserita) || potenzaInserita <= 0) {
      setErrore("Inserisci una potenza valida maggiore di zero.");
      setRisultato(null);
      return;
    }

    if (
      !Number.isInteger(anno) ||
      anno < 1900 ||
      anno > annoCorrente
    ) {
      setErrore("Inserisci un anno di costruzione valido.");
      setRisultato(null);
      return;
    }

    const kw =
      unitaPotenza === "CV"
        ? potenzaInserita * 0.7355
        : potenzaInserita;

    const tariffa = tariffeBase[classe];

    const kwFino100 = Math.min(kw, 100);
    const kwOltre100 = Math.max(kw - 100, 0);

    const bolloBase =
      kwFino100 * tariffa.fino100 +
      kwOltre100 * tariffa.oltre100;

    const etaVeicolo = annoCorrente - anno;
    const kwSuperbollo = Math.max(kw - 185, 0);

    let tariffaSuperbollo = 20;

    if (etaVeicolo >= 20) {
      tariffaSuperbollo = 0;
    } else if (etaVeicolo >= 15) {
      tariffaSuperbollo = 3;
    } else if (etaVeicolo >= 10) {
      tariffaSuperbollo = 6;
    } else if (etaVeicolo >= 5) {
      tariffaSuperbollo = 12;
    }

    const superbollo = kwSuperbollo * tariffaSuperbollo;

    setErrore("");
    setRisultato({
      potenzaKw: kw,
      bolloBase,
      superbollo,
      totale: bolloBase + superbollo,
      tariffaFino100: tariffa.fino100,
      tariffaOltre100: tariffa.oltre100,
    });
  }

  function reset() {
    setRegione("Lazio");
    setClasse("Euro 6");
    setPotenza("");
    setUnitaPotenza("kW");
    setAnnoCostruzione("");
    setRisultato(null);
    setErrore("");
  }

  const potenzaConvertita =
    potenza && Number.isFinite(convertiNumero(potenza))
      ? unitaPotenza === "CV"
        ? convertiNumero(potenza) * 0.7355
        : convertiNumero(potenza) / 0.7355
      : null;

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-950">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/auto"
          className="text-sm font-bold text-blue-600 transition hover:text-blue-700"
        >
          ← Torna a Vyqur Auto
        </Link>

        <div className="mt-7">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Vyqur Auto
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            💶 Calcola il bollo auto
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-800">
            Ottieni una stima del bollo e dell’eventuale superbollo inserendo
            regione, potenza, classe ambientale e anno del veicolo.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-5">
          <p className="font-black text-slate-950">
            Stima indicativa
          </p>

          <p className="mt-2 leading-7 text-slate-800">
            Tariffe, riduzioni ed esenzioni possono cambiare in base alla
            Regione e alle caratteristiche del veicolo. Prima del pagamento,
            verifica sempre l’importo sul servizio ufficiale.
          </p>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
          <div className="space-y-7">
            <CampoSelect
              label="Regione di residenza"
              valore={regione}
              onChange={setRegione}
              opzioni={regioni}
            />

            <CampoSelect
              label="Classe ambientale"
              valore={classe}
              onChange={(valore) =>
                setClasse(valore as ClasseAmbientale)
              }
              opzioni={classiAmbientali}
            />

            <div>
              <label className="mb-2 block font-bold text-slate-950">
                Potenza del veicolo
              </label>

              <div className="mb-3 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setUnitaPotenza("kW")}
                  className={`rounded-2xl border px-4 py-3 font-black transition ${
                    unitaPotenza === "kW"
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-300 bg-white text-slate-950 hover:bg-slate-100"
                  }`}
                >
                  kW
                </button>

                <button
                  type="button"
                  onClick={() => setUnitaPotenza("CV")}
                  className={`rounded-2xl border px-4 py-3 font-black transition ${
                    unitaPotenza === "CV"
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-300 bg-white text-slate-950 hover:bg-slate-100"
                  }`}
                >
                  Cavalli (CV)
                </button>
              </div>

              <CampoNumero
                label=""
                valore={potenza}
                onChange={setPotenza}
                placeholder={
                  unitaPotenza === "kW" ? "Es. 110" : "Es. 150"
                }
                unita={unitaPotenza}
              />

              {potenzaConvertita !== null && potenzaConvertita > 0 && (
                <p className="mt-3 text-sm font-bold text-slate-800">
                  {unitaPotenza === "CV"
                    ? `Equivalgono a circa ${formattaNumero(
                        potenzaConvertita
                      )} kW`
                    : `Equivalgono a circa ${formattaNumero(
                        potenzaConvertita
                      )} CV`}
                </p>
              )}
            </div>

            <CampoNumero
              label="Anno di costruzione"
              valore={annoCostruzione}
              onChange={setAnnoCostruzione}
              placeholder="Es. 2022"
              unita="anno"
            />

            {errore && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 font-bold text-red-800">
                {errore}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={calcola}
                className="rounded-2xl bg-blue-600 px-6 py-4 text-lg font-black text-white transition hover:bg-blue-700"
              >
                Calcola la stima
              </button>

              <button
                type="button"
                onClick={reset}
                className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-lg font-black text-slate-950 transition hover:bg-slate-100"
              >
                Reset
              </button>
            </div>
          </div>
        </section>

        {risultato && (
          <section className="mt-8 rounded-3xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
              Stima complessiva
            </p>

            <p className="mt-3 text-5xl font-black tracking-tight text-slate-950">
              {formattaEuro(risultato.totale)}
            </p>

            <p className="mt-3 font-semibold text-slate-800">
              Stima riferita alla Regione {regione}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <RisultatoCard
                icona="⚙️"
                titolo="Potenza usata nel calcolo"
                valore={`${formattaNumero(risultato.potenzaKw)} kW`}
              />

              <RisultatoCard
                icona="🚗"
                titolo="Bollo base stimato"
                valore={formattaEuro(risultato.bolloBase)}
              />

              <RisultatoCard
                icona="⚡"
                titolo="Superbollo stimato"
                valore={formattaEuro(risultato.superbollo)}
              />

              <RisultatoCard
                icona="📉"
                titolo="Tariffa fino a 100 kW"
                valore={`${formattaEuro(
                  risultato.tariffaFino100
                )}/kW`}
              />

              <RisultatoCard
                icona="📈"
                titolo="Tariffa oltre 100 kW"
                valore={`${formattaEuro(
                  risultato.tariffaOltre100
                )}/kW`}
              />
            </div>

            {risultato.superbollo > 0 && (
              <div className="mt-6 rounded-2xl border border-blue-200 bg-white p-5">
                <h2 className="text-lg font-black text-slate-950">
                  ⚠️ Il veicolo supera 185 kW
                </h2>

                <p className="mt-2 leading-7 text-slate-800">
                  La stima include l’addizionale erariale prevista per la
                  potenza eccedente i 185 kW, ridotta in base all’età del
                  veicolo.
                </p>
              </div>
            )}
          </section>
        )}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            Guida al calcolo del bollo auto
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
            Come calcolare il bollo auto
          </h2>

          <div className="mt-5 space-y-4 leading-8 text-slate-800">
            <p>
              Il <strong>calcolo del bollo auto</strong> dipende soprattutto
              dalla potenza del veicolo espressa in kW, dalla classe ambientale
              e dalle regole applicabili al veicolo e alla Regione di
              riferimento. Con Vyqur puoi inserire questi dati e ottenere una
              stima immediata dell'importo.
            </p>

            <p>
              Se conosci soltanto i cavalli, puoi selezionare <strong>CV</strong>
              e il simulatore convertirà automaticamente la potenza in kW.
              Il risultato distingue inoltre il bollo base dall'eventuale
              superbollo, quando applicabile.
            </p>

            <h3 className="pt-2 text-xl font-black text-slate-950">
              Potenza, classe ambientale e superbollo
            </h3>

            <p>
              La potenza indicata sulla carta di circolazione è uno dei dati
              principali utilizzati nel calcolo. Anche la classe ambientale può
              incidere sulla tariffa applicata. Per i veicoli con potenza
              elevata può inoltre essere prevista un'addizionale erariale,
              comunemente chiamata superbollo.
            </p>

            <p>
              Il risultato di Vyqur è una <strong>stima del bollo auto</strong>
              e non sostituisce l'importo ufficiale. Riduzioni, esenzioni e
              regole territoriali possono variare: prima del pagamento verifica
              sempre i dati presso il servizio ufficiale competente.
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-black text-slate-950">
            ℹ️ Dove trovi i dati
          </h2>

          <ul className="mt-4 space-y-3 text-slate-800">
            <li>
              • I kW si trovano alla voce P.2 della carta di circolazione.
            </li>
            <li>
              • Se conosci solo i cavalli, puoi selezionare CV e inserirli
              direttamente.
            </li>
            <li>
              • La classe ambientale è indicata sul libretto del veicolo.
            </li>
            <li>
              • Per il superbollo conta l’età dalla costruzione del veicolo.
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}

function CampoNumero({
  label,
  valore,
  onChange,
  placeholder,
  unita,
}: {
  label: string;
  valore: string;
  onChange: (valore: string) => void;
  placeholder: string;
  unita: string;
}) {
  return (
    <div>
      {label && (
        <label className="mb-2 block font-bold text-slate-950">
          {label}
        </label>
      )}

      <div className="flex overflow-hidden rounded-2xl border border-slate-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
        <input
          type="text"
          inputMode="decimal"
          value={valore}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="min-w-0 flex-1 px-4 py-4 text-lg font-semibold text-slate-950 outline-none placeholder:text-slate-500"
        />

        <span className="flex items-center border-l border-slate-300 bg-slate-100 px-4 font-bold text-slate-950">
          {unita}
        </span>
      </div>
    </div>
  );
}

function CampoSelect({
  label,
  valore,
  onChange,
  opzioni,
}: {
  label: string;
  valore: string;
  onChange: (valore: string) => void;
  opzioni: string[];
}) {
  return (
    <div>
      <label className="mb-2 block font-bold text-slate-950">
        {label}
      </label>

      <select
        value={valore}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      >
        {opzioni.map((opzione) => (
          <option key={opzione} value={opzione}>
            {opzione}
          </option>
        ))}
      </select>
    </div>
  );
}

function RisultatoCard({
  icona,
  titolo,
  valore,
}: {
  icona: string;
  titolo: string;
  valore: string;
}) {
  return (
    <div className="rounded-2xl border border-blue-200 bg-white p-5">
      <p className="text-2xl">{icona}</p>
      <p className="mt-3 text-sm font-bold text-slate-800">
        {titolo}
      </p>
      <p className="mt-2 text-2xl font-black text-slate-950">
        {valore}
      </p>
    </div>
  );
}

function formattaNumero(numero: number) {
  return new Intl.NumberFormat("it-IT", {
    maximumFractionDigits: 1,
  }).format(numero);
}

function formattaEuro(numero: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(numero);
}