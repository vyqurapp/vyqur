"use client";

import { useState } from "react";

import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import FAQ from "../../../components/FAQ";
import InfoBox from "../../../components/InfoBox";
import InputNumber from "../../../components/InputNumber";
import ResultCard from "../../../components/ResultCard";
import ToolLayout from "../../../components/ToolLayout";

import { calcolaCostoAnnualeAuto } from "../../../lib/autoCalculations";
import {
  formattaEuro,
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

type Risultato = ReturnType<typeof calcolaCostoAnnualeAuto>;

export default function CostoAnnualePage() {
  const [chilometri, setChilometri] = useState("");
  const [consumo, setConsumo] = useState("");
  const [prezzoCarburante, setPrezzoCarburante] = useState("");
  const [bollo, setBollo] = useState("");
  const [assicurazione, setAssicurazione] = useState("");
  const [manutenzione, setManutenzione] = useState("");
  const [parcheggi, setParcheggi] = useState("");
  const [pedaggi, setPedaggi] = useState("");
  const [altreSpese, setAltreSpese] = useState("");

  const [risultato, setRisultato] = useState<Risultato | null>(null);
  const [errore, setErrore] = useState("");

  function calcola() {
    const chilometriAnnui = numeroPositivo(chilometri);
    const consumoLitri100Km = numeroPositivo(consumo);
    const prezzoLitro = numeroPositivo(prezzoCarburante);

    if (
      chilometriAnnui === null ||
      consumoLitri100Km === null ||
      prezzoLitro === null
    ) {
      setErrore(
        "Inserisci chilometri, consumo medio e prezzo del carburante maggiori di zero."
      );
      setRisultato(null);
      return;
    }

    const nuovoRisultato = calcolaCostoAnnualeAuto({
      chilometriAnnui,
      consumoLitri100Km,
      prezzoLitro,
      bollo: numeroNonNegativo(bollo),
      assicurazione: numeroNonNegativo(assicurazione),
      manutenzione: numeroNonNegativo(manutenzione),
      parcheggi: numeroNonNegativo(parcheggi),
      pedaggi: numeroNonNegativo(pedaggi),
      altreSpese: numeroNonNegativo(altreSpese),
    });

    setErrore("");
    setRisultato(nuovoRisultato);
  }

  function reset() {
    setChilometri("");
    setConsumo("");
    setPrezzoCarburante("");
    setBollo("");
    setAssicurazione("");
    setManutenzione("");
    setParcheggi("");
    setPedaggi("");
    setAltreSpese("");
    setRisultato(null);
    setErrore("");
  }

  return (
    <ToolLayout
      category="Auto"
      categoryHref="/auto"
      icon="📊"
      title="Quanto costa mantenere la tua auto?"
      description="Calcola il costo reale annuale della tua auto sommando carburante, bollo, assicurazione, manutenzione e tutte le altre spese."
    >
      <div className="mb-6">
        <Badge>Calcolatore completo</Badge>
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            Utilizzo e carburante
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <InputNumber
              label="Chilometri percorsi ogni anno"
              value={chilometri}
              onChange={setChilometri}
              placeholder="Es. 15.000"
              suffix="km"
            />

            <InputNumber
              label="Consumo medio dell’auto"
              value={consumo}
              onChange={setConsumo}
              placeholder="Es. 6,2"
              suffix="L/100 km"
            />

            <InputNumber
              label="Prezzo medio del carburante"
              value={prezzoCarburante}
              onChange={setPrezzoCarburante}
              placeholder="Es. 1,85"
              suffix="€/L"
            />
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-10">
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            Altre spese annuali
          </p>

          <p className="mt-2 text-slate-800">
            Lascia vuoti i campi delle spese che non sostieni.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <InputNumber
              label="Bollo"
              value={bollo}
              onChange={setBollo}
              placeholder="Es. 320"
              suffix="€"
            />

            <InputNumber
              label="Assicurazione"
              value={assicurazione}
              onChange={setAssicurazione}
              placeholder="Es. 650"
              suffix="€"
            />

            <InputNumber
              label="Manutenzione e tagliandi"
              value={manutenzione}
              onChange={setManutenzione}
              placeholder="Es. 500"
              suffix="€"
            />

            <InputNumber
              label="Parcheggi"
              value={parcheggi}
              onChange={setParcheggi}
              placeholder="Es. 240"
              suffix="€"
            />

            <InputNumber
              label="Pedaggi"
              value={pedaggi}
              onChange={setPedaggi}
              placeholder="Es. 300"
              suffix="€"
            />

            <InputNumber
              label="Altre spese"
              value={altreSpese}
              onChange={setAltreSpese}
              placeholder="Es. 200"
              suffix="€"
            />
          </div>
        </div>

        {errore && (
          <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-4 font-bold text-red-800">
            {errore}
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Button onClick={calcola} larghezzaCompleta>
            Calcola il costo annuale
          </Button>

          <Button
            onClick={reset}
            variante="secondario"
            larghezzaCompleta
          >
            Reset
          </Button>
        </div>
      </section>

      {risultato && (
        <section className="mt-8 rounded-3xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
            Costo complessivo
          </p>

          <p className="mt-3 text-5xl font-black tracking-tight text-slate-950">
            {formattaEuro(risultato.totaleAnnuale)}
          </p>

          <p className="mt-3 font-bold text-slate-800">
            all’anno per mantenere e utilizzare la tua auto
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <ResultCard
              icon="📅"
              title="Costo mensile"
              value={formattaEuro(risultato.totaleMensile)}
              highlighted
            />

            <ResultCard
              icon="☀️"
              title="Costo giornaliero"
              value={formattaEuro(risultato.totaleGiornaliero)}
            />

            <ResultCard
              icon="📍"
              title="Costo per chilometro"
              value={`${formattaEuro(risultato.costoKm)}/km`}
            />

            <ResultCard
              icon="⛽"
              title="Carburante annuale"
              value={formattaEuro(risultato.carburante)}
            />

            <ResultCard
              icon="🧾"
              title="Altri costi annuali"
              value={formattaEuro(risultato.altriCosti)}
            />
          </div>

          <div className="mt-6">
            <InfoBox title="Analisi Vyqur" icon="💡">
              <p>
                La spesa più alta è{" "}
                <strong>{risultato.vocePrincipale.nome}</strong>, con{" "}
                <strong>
                  {formattaEuro(risultato.vocePrincipale.importo)}
                </strong>
                , pari a circa{" "}
                <strong>
                  {formattaPercentuale(
                    risultato.vocePrincipale.percentuale
                  )}
                </strong>{" "}
                del costo annuale totale.
              </p>
            </InfoBox>
          </div>
        </section>
      )}

      <div className="mt-8">
        <InfoBox title="Cosa includere nel calcolo" icon="ℹ️">
          <ul className="space-y-3">
            <li>• Manutenzione ordinaria, tagliandi e pneumatici.</li>
            <li>• Parcheggi, garage, pedaggi e lavaggi.</li>
            <li>
              • Rate del finanziamento e svalutazione non sono incluse in
              questa versione.
            </li>
          </ul>
        </InfoBox>
      </div>

      <div className="mt-8">
        <FAQ
          items={[
            {
              question: "Il risultato è preciso?",
              answer:
                "È una stima basata sui dati inseriti. Le spese reali possono cambiare in base ai prezzi del carburante, allo stile di guida e agli imprevisti.",
            },
            {
              question: "Devo compilare tutti i campi?",
              answer:
                "Chilometri, consumo e prezzo del carburante sono obbligatori. Gli altri campi possono essere lasciati vuoti.",
            },
            {
              question: "La rata dell’auto è inclusa?",
              answer:
                "No. Questo strumento considera le spese di utilizzo e mantenimento. Il finanziamento verrà calcolato con uno strumento dedicato.",
            },
            {
              question: "Posso usare la virgola nei numeri?",
              answer:
                "Sì. Puoi inserire, per esempio, sia 6,2 sia 6.2.",
            },
          ]}
        />
      </div>
    </ToolLayout>
  );
}