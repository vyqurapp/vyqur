"use client";

import Link from "next/link";
import { useState } from "react";

type Risultato = {
  distanzaTotale: number;
  litriConsumati: number;
  costoTotale: number;
  costoKm: number;
  risparmioDieciCentesimi: number;
  tempoOre: number;
};

export default function CarburantePage() {
  const [distanza, setDistanza] = useState("");
  const [consumo, setConsumo] = useState("");
  const [prezzo, setPrezzo] = useState("");
  const [velocita, setVelocita] = useState("");
  const [andataRitorno, setAndataRitorno] = useState(false);
  const [risultato, setRisultato] = useState<Risultato | null>(null);
  const [errore, setErrore] = useState("");

  function convertiNumero(valore: string) {
    return Number(valore.replace(",", "."));
  }

  function calcola() {
    const distanzaNumero = convertiNumero(distanza);
    const consumoNumero = convertiNumero(consumo);
    const prezzoNumero = convertiNumero(prezzo);
    const velocitaNumero = convertiNumero(velocita);

    if (
      !Number.isFinite(distanzaNumero) ||
      !Number.isFinite(consumoNumero) ||
      !Number.isFinite(prezzoNumero) ||
      !Number.isFinite(velocitaNumero) ||
      distanzaNumero <= 0 ||
      consumoNumero <= 0 ||
      prezzoNumero <= 0 ||
      velocitaNumero <= 0
    ) {
      setErrore("Inserisci valori validi maggiori di zero.");
      setRisultato(null);
      return;
    }

    const distanzaTotale = andataRitorno
      ? distanzaNumero * 2
      : distanzaNumero;

    const litriConsumati = (distanzaTotale * consumoNumero) / 100;
    const costoTotale = litriConsumati * prezzoNumero;
    const costoKm = costoTotale / distanzaTotale;
    const risparmioDieciCentesimi = litriConsumati * 0.1;
    const tempoOre = distanzaTotale / velocitaNumero;

    setErrore("");
    setRisultato({
      distanzaTotale,
      litriConsumati,
      costoTotale,
      costoKm,
      risparmioDieciCentesimi,
      tempoOre,
    });
  }

  function reset() {
    setDistanza("");
    setConsumo("");
    setPrezzo("");
    setVelocita("");
    setAndataRitorno(false);
    setRisultato(null);
    setErrore("");
  }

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
            ⛽ Calcola il costo del carburante
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-800">
            Inserisci i dati del viaggio per calcolare costo, consumo, durata
            stimata e possibili risparmi.
          </p>
        </div>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
          <div className="space-y-7">
            <CampoNumero
              label="Distanza del viaggio"
              valore={distanza}
              onChange={setDistanza}
              placeholder="Es. 350"
              unita="km"
            />

            <CampoNumero
              label="Consumo medio dell’auto"
              valore={consumo}
              onChange={setConsumo}
              placeholder="Es. 5,8"
              unita="L/100 km"
            />

            <CampoNumero
              label="Prezzo del carburante"
              valore={prezzo}
              onChange={setPrezzo}
              placeholder="Es. 1,82"
              unita="€/L"
            />

            <CampoNumero
              label="Velocità media prevista"
              valore={velocita}
              onChange={setVelocita}
              placeholder="Es. 90"
              unita="km/h"
            />

            <label className="flex cursor-pointer items-center justify-between rounded-2xl border border-slate-300 bg-slate-50 p-4">
              <div>
                <p className="font-bold text-slate-950">Andata e ritorno</p>
                <p className="mt-1 text-sm text-slate-800">
                  Raddoppia automaticamente la distanza inserita.
                </p>
              </div>

              <input
                type="checkbox"
                checked={andataRitorno}
                onChange={(event) => setAndataRitorno(event.target.checked)}
                className="h-5 w-5 accent-blue-600"
              />
            </label>

            {errore && (
              <div className="rounded-2xl border border-red-200 bg-red-50 p-4 font-semibold text-red-800">
                {errore}
              </div>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={calcola}
                className="rounded-2xl bg-blue-600 px-6 py-4 text-lg font-black text-white transition hover:bg-blue-700"
              >
                Calcola il costo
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
              💰 Costo del viaggio
            </p>

            <p className="mt-3 text-5xl font-black tracking-tight text-slate-950">
              {formattaEuro(risultato.costoTotale)}
            </p>

            <p className="mt-3 font-semibold text-slate-800">
              Percorso totale di{" "}
              {formattaNumero(risultato.distanzaTotale)} km
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <RisultatoCard
                icona="📍"
                titolo="Distanza totale"
                valore={`${formattaNumero(risultato.distanzaTotale)} km`}
              />

              <RisultatoCard
                icona="⛽"
                titolo="Carburante necessario"
                valore={`${formattaNumero(risultato.litriConsumati)} L`}
              />

              <RisultatoCard
                icona="💶"
                titolo="Costo totale"
                valore={formattaEuro(risultato.costoTotale)}
              />

              <RisultatoCard
                icona="🚗"
                titolo="Costo per chilometro"
                valore={`${formattaEuro(risultato.costoKm)}/km`}
              />

              <RisultatoCard
                icona="⏱️"
                titolo="Tempo di guida stimato"
                valore={formattaDurata(risultato.tempoOre)}
              />
            </div>

            <div className="mt-6 rounded-2xl border border-blue-200 bg-white p-5">
              <h3 className="text-lg font-black text-slate-950">
                💡 Come puoi risparmiare
              </h3>

              <p className="mt-2 leading-7 text-slate-800">
                Trovando carburante a 0,10 € in meno al litro, su questo viaggio
                risparmieresti circa{" "}
                <strong>
                  {formattaEuro(risultato.risparmioDieciCentesimi)}
                </strong>
                .
              </p>
            </div>
          </section>
        )}

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            Guida al costo del carburante
          </p>

          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
            Come calcolare il costo del carburante per un viaggio
          </h2>

          <div className="mt-5 space-y-4 leading-8 text-slate-800">
            <p>
              Per il <strong>calcolo del costo del carburante</strong> servono
              principalmente la distanza da percorrere, il consumo medio
              dell'auto e il prezzo del carburante al litro. Il simulatore Vyqur
              usa questi dati per stimare quanti litri saranno necessari e
              quanto spenderai per il viaggio.
            </p>

            <p>
              Puoi calcolare anche un viaggio di <strong>andata e ritorno</strong>
              e vedere il costo per chilometro, i litri consumati e il tempo di
              guida stimato. In questo modo puoi confrontare più scenari prima
              di partire e capire quanto incidono consumi e prezzo di benzina o
              diesel sulla spesa complessiva.
            </p>

            <h3 className="pt-2 text-xl font-black text-slate-950">
              Formula per stimare la spesa del viaggio
            </h3>

            <p>
              Con un consumo espresso in litri ogni 100 km, i litri necessari
              si ottengono moltiplicando i chilometri per il consumo medio e
              dividendo il risultato per 100. Moltiplicando poi i litri stimati
              per il prezzo al litro si ottiene il costo indicativo del
              carburante.
            </p>
          </div>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <h2 className="text-xl font-black text-slate-950">
            💡 Consigli Vyqur
          </h2>

          <ul className="mt-4 space-y-3 text-slate-800">
            <li>• Mantieni una velocità il più possibile costante.</li>
            <li>• Controlla la pressione degli pneumatici.</li>
            <li>• Evita accelerazioni e frenate brusche.</li>
            <li>• Confronta i prezzi dei distributori prima di partire.</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-slate-950">
            Continua con altri strumenti
          </h2>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <StrumentoCorrelato
              href="/auto/bollo"
              icona="💶"
              titolo="Calcola il bollo auto"
            />

            <StrumentoCorrelato
              href="/auto/assicurazione"
              icona="🛡️"
              titolo="Stima l’assicurazione"
            />

            <StrumentoCorrelato
              href="/auto/costo-annuale"
              icona="📊"
              titolo="Calcola il costo annuale"
            />

            <StrumentoCorrelato
              href="/auto/finanziamento"
              icona="💳"
              titolo="Simula un finanziamento"
            />
          </div>
        </section>
      </div>
    </main>
  );
}

type CampoNumeroProps = {
  label: string;
  valore: string;
  onChange: (valore: string) => void;
  placeholder: string;
  unita: string;
};

function CampoNumero({
  label,
  valore,
  onChange,
  placeholder,
  unita,
}: CampoNumeroProps) {
  return (
    <div>
      <label className="mb-2 block font-bold text-slate-950">{label}</label>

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
      <p className="mt-3 text-sm font-bold text-slate-800">{titolo}</p>
      <p className="mt-2 text-2xl font-black text-slate-950">{valore}</p>
    </div>
  );
}

function StrumentoCorrelato({
  href,
  icona,
  titolo,
}: {
  href: string;
  icona: string;
  titolo: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
    >
      <p className="text-3xl">{icona}</p>
      <p className="mt-4 font-black text-slate-950">{titolo}</p>
      <p className="mt-3 text-sm font-bold text-blue-600">
        Apri strumento →
      </p>
    </Link>
  );
}

function formattaNumero(numero: number) {
  return new Intl.NumberFormat("it-IT", {
    maximumFractionDigits: 2,
  }).format(numero);
}

function formattaEuro(numero: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(numero);
}

function formattaDurata(oreTotali: number) {
  const ore = Math.floor(oreTotali);
  const minuti = Math.round((oreTotali - ore) * 60);

  if (ore === 0) {
    return `${minuti} min`;
  }

  if (minuti === 60) {
    return `${ore + 1} h`;
  }

  return minuti > 0 ? `${ore} h ${minuti} min` : `${ore} h`;
}