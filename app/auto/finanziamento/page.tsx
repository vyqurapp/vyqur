"use client";

import { useState } from "react";

import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import FAQ from "../../../components/FAQ";
import InfoBox from "../../../components/InfoBox";
import InputNumber from "../../../components/InputNumber";
import ResultCard from "../../../components/ResultCard";
import ToolLayout from "../../../components/ToolLayout";

import {
  formattaEuro,
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

type RisultatoFinanziamento = {
  prezzoAuto: number;
  anticipo: number;
  capitaleFinanziato: number;
  maxiRata: number;
  durataMesi: number;
  tan: number;
  rataMensile: number;
  totaleRateMensili: number;
  interessiTotali: number;
  speseIniziali: number;
  costoComplessivo: number;
  incidenzaInteressi: number;
};

type ConfrontoDurata = {
  durataMesi: number;
  rataMensile: number;
  interessiTotali: number;
  costoComplessivo: number;
};

export default function FinanziamentoAutoPage() {
  const [prezzoAuto, setPrezzoAuto] = useState("");
  const [anticipo, setAnticipo] = useState("");
  const [maxiRata, setMaxiRata] = useState("");
  const [durataMesi, setDurataMesi] = useState("");
  const [tan, setTan] = useState("");
  const [speseIniziali, setSpeseIniziali] = useState("");

  const [risultato, setRisultato] =
    useState<RisultatoFinanziamento | null>(null);

  const [confronti, setConfronti] = useState<ConfrontoDurata[]>([]);
  const [errore, setErrore] = useState("");

  function calcolaRata({
    capitale,
    maxiRataFinale,
    mesi,
    tanAnnuale,
  }: {
    capitale: number;
    maxiRataFinale: number;
    mesi: number;
    tanAnnuale: number;
  }) {
    const tassoMensile = tanAnnuale / 100 / 12;

    if (tassoMensile === 0) {
      return (capitale - maxiRataFinale) / mesi;
    }

    const valoreAttualeMaxiRata =
      maxiRataFinale / Math.pow(1 + tassoMensile, mesi);

    const capitaleDaAmmortizzare =
      capitale - valoreAttualeMaxiRata;

    return (
      (capitaleDaAmmortizzare * tassoMensile) /
      (1 - Math.pow(1 + tassoMensile, -mesi))
    );
  }

  function creaSimulazione({
    prezzo,
    anticipoVersato,
    maxiRataFinale,
    mesi,
    tanAnnuale,
    spese,
  }: {
    prezzo: number;
    anticipoVersato: number;
    maxiRataFinale: number;
    mesi: number;
    tanAnnuale: number;
    spese: number;
  }): RisultatoFinanziamento {
    const capitaleFinanziato = prezzo - anticipoVersato;

    const rataMensile = calcolaRata({
      capitale: capitaleFinanziato,
      maxiRataFinale,
      mesi,
      tanAnnuale,
    });

    const totaleRateMensili = rataMensile * mesi;

    const interessiTotali =
      totaleRateMensili +
      maxiRataFinale -
      capitaleFinanziato;

    const costoComplessivo =
      anticipoVersato +
      totaleRateMensili +
      maxiRataFinale +
      spese;

    const incidenzaInteressi =
      capitaleFinanziato > 0
        ? (interessiTotali / capitaleFinanziato) * 100
        : 0;

    return {
      prezzoAuto: prezzo,
      anticipo: anticipoVersato,
      capitaleFinanziato,
      maxiRata: maxiRataFinale,
      durataMesi: mesi,
      tan: tanAnnuale,
      rataMensile,
      totaleRateMensili,
      interessiTotali,
      speseIniziali: spese,
      costoComplessivo,
      incidenzaInteressi,
    };
  }

  function calcola() {
    const prezzo = numeroPositivo(prezzoAuto);
    const mesi = numeroPositivo(durataMesi);
    const tassoTan = numeroNonNegativo(tan);

    const anticipoVersato = numeroNonNegativo(anticipo);
    const maxiRataFinale = numeroNonNegativo(maxiRata);
    const spese = numeroNonNegativo(speseIniziali);

    if (prezzo === null) {
      setErrore("Inserisci un prezzo dell’auto maggiore di zero.");
      setRisultato(null);
      setConfronti([]);
      return;
    }

    if (mesi === null || !Number.isInteger(mesi)) {
      setErrore("Inserisci una durata valida espressa in mesi.");
      setRisultato(null);
      setConfronti([]);
      return;
    }

    if (mesi < 12 || mesi > 120) {
      setErrore("La durata deve essere compresa tra 12 e 120 mesi.");
      setRisultato(null);
      setConfronti([]);
      return;
    }

    if (anticipoVersato >= prezzo) {
      setErrore(
        "L’anticipo deve essere inferiore al prezzo dell’auto."
      );
      setRisultato(null);
      setConfronti([]);
      return;
    }

    const capitaleFinanziato = prezzo - anticipoVersato;

    if (maxiRataFinale >= capitaleFinanziato) {
      setErrore(
        "La maxi rata finale deve essere inferiore all’importo finanziato."
      );
      setRisultato(null);
      setConfronti([]);
      return;
    }

    if (tassoTan > 30) {
      setErrore(
        "Controlla il TAN inserito: sembra superiore al 30%."
      );
      setRisultato(null);
      setConfronti([]);
      return;
    }

    const nuovoRisultato = creaSimulazione({
      prezzo,
      anticipoVersato,
      maxiRataFinale,
      mesi,
      tanAnnuale: tassoTan,
      spese,
    });

    const durateConfronto = [36, 60, 84];

    const nuoviConfronti = durateConfronto.map(
      (durata): ConfrontoDurata => {
        const simulazione = creaSimulazione({
          prezzo,
          anticipoVersato,
          maxiRataFinale,
          mesi: durata,
          tanAnnuale: tassoTan,
          spese,
        });

        return {
          durataMesi: durata,
          rataMensile: simulazione.rataMensile,
          interessiTotali: simulazione.interessiTotali,
          costoComplessivo: simulazione.costoComplessivo,
        };
      }
    );

    setErrore("");
    setRisultato(nuovoRisultato);
    setConfronti(nuoviConfronti);
  }

  function reset() {
    setPrezzoAuto("");
    setAnticipo("");
    setMaxiRata("");
    setDurataMesi("");
    setTan("");
    setSpeseIniziali("");
    setRisultato(null);
    setConfronti([]);
    setErrore("");
  }

  return (
    <ToolLayout
      category="Auto"
      categoryHref="/auto"
      icon="💳"
      title="Simula il finanziamento auto"
      description="Calcola la rata mensile, gli interessi e il costo complessivo del finanziamento, con o senza anticipo e maxi rata finale."
    >
      <div className="mb-6 flex flex-wrap gap-3">
        <Badge>Simulatore finanziamento</Badge>
        <Badge variant="slate">TAN</Badge>
      </div>

      <InfoBox
        title="Prima di iniziare"
        icon="ℹ️"
        variant="info"
      >
        <p>
          Inserisci il <strong>TAN</strong> indicato nell’offerta.
          Il calcolo non rappresenta il TAEG, perché il TAEG può includere
          assicurazioni, commissioni e altre spese non inserite nel simulatore.
        </p>
      </InfoBox>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <InputNumber
            label="Prezzo dell’auto"
            value={prezzoAuto}
            onChange={setPrezzoAuto}
            placeholder="Es. 30.000"
            suffix="€"
          />

          <InputNumber
            label="Anticipo"
            value={anticipo}
            onChange={setAnticipo}
            placeholder="Es. 5.000"
            suffix="€"
          />

          <InputNumber
            label="Durata del finanziamento"
            value={durataMesi}
            onChange={setDurataMesi}
            placeholder="Es. 60"
            suffix="mesi"
          />

          <InputNumber
            label="TAN annuale"
            value={tan}
            onChange={setTan}
            placeholder="Es. 7,5"
            suffix="%"
          />

          <InputNumber
            label="Maxi rata finale"
            value={maxiRata}
            onChange={setMaxiRata}
            placeholder="Es. 10.000"
            suffix="€"
          />

          <InputNumber
            label="Spese iniziali"
            value={speseIniziali}
            onChange={setSpeseIniziali}
            placeholder="Es. 350"
            suffix="€"
          />
        </div>

        <p className="mt-5 text-sm leading-6 text-slate-800">
          Anticipo, maxi rata e spese iniziali sono facoltativi. Se non
          previsti, puoi lasciare i campi vuoti.
        </p>

        {errore && (
          <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-4 font-bold text-red-800">
            {errore}
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Button onClick={calcola} larghezzaCompleta>
            Calcola il finanziamento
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
        <>
          <section className="mt-8 rounded-3xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
              Rata mensile stimata
            </p>

            <p className="mt-3 text-5xl font-black tracking-tight text-slate-950">
              {formattaEuro(risultato.rataMensile)}
            </p>

            <p className="mt-3 font-bold text-slate-800">
              per {risultato.durataMesi} mesi
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <ResultCard
                icon="💰"
                title="Capitale finanziato"
                value={formattaEuro(
                  risultato.capitaleFinanziato
                )}
              />

              <ResultCard
                icon="📅"
                title="Totale rate mensili"
                value={formattaEuro(
                  risultato.totaleRateMensili
                )}
              />

              <ResultCard
                icon="📈"
                title="Interessi totali"
                value={formattaEuro(
                  risultato.interessiTotali
                )}
                highlighted
              />

              <ResultCard
                icon="🏁"
                title="Maxi rata finale"
                value={formattaEuro(risultato.maxiRata)}
              />

              <ResultCard
                icon="🧾"
                title="Spese iniziali"
                value={formattaEuro(
                  risultato.speseIniziali
                )}
              />

              <ResultCard
                icon="💳"
                title="Costo complessivo"
                value={formattaEuro(
                  risultato.costoComplessivo
                )}
                highlighted
              />
            </div>

            <div className="mt-6">
              <InfoBox title="Analisi Vyqur" icon="💡">
                <p>
                  Con questa configurazione pagheresti circa{" "}
                  <strong>
                    {formattaEuro(risultato.interessiTotali)}
                  </strong>{" "}
                  di interessi, equivalenti al{" "}
                  <strong>
                    {formattaPercentuale(
                      risultato.incidenzaInteressi
                    )}
                  </strong>{" "}
                  del capitale finanziato.
                </p>

                {risultato.maxiRata > 0 && (
                  <p className="mt-3">
                    La rata mensile è più bassa grazie alla maxi rata
                    finale di{" "}
                    <strong>
                      {formattaEuro(risultato.maxiRata)}
                    </strong>
                    , che dovrà però essere pagata o rifinanziata alla
                    scadenza.
                  </p>
                )}
              </InfoBox>
            </div>
          </section>

          <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">
              Confronto tra le durate
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Una durata più lunga riduce la rata mensile, ma generalmente
              aumenta gli interessi complessivi.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {confronti.map((confronto) => (
                <div
                  key={confronto.durataMesi}
                  className={`rounded-2xl border p-5 ${
                    confronto.durataMesi ===
                    risultato.durataMesi
                      ? "border-blue-400 bg-blue-50"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="text-sm font-black uppercase tracking-wider text-blue-600">
                    {confronto.durataMesi} mesi
                  </p>

                  <p className="mt-3 text-3xl font-black text-slate-950">
                    {formattaEuro(confronto.rataMensile)}
                  </p>

                  <p className="mt-1 text-sm font-bold text-slate-800">
                    al mese
                  </p>

                  <div className="mt-5 space-y-2 text-sm text-slate-800">
                    <p>
                      Interessi:{" "}
                      <strong>
                        {formattaEuro(
                          confronto.interessiTotali
                        )}
                      </strong>
                    </p>

                    <p>
                      Totale pagato:{" "}
                      <strong>
                        {formattaEuro(
                          confronto.costoComplessivo
                        )}
                      </strong>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <div className="mt-8">
        <InfoBox
          title="Attenzione alla maxi rata finale"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Una maxi rata può rendere più leggero il pagamento mensile,
            ma lascia una somma importante da versare alla fine. Valuta
            fin dall’inizio se potrai pagarla, rifinanziarla oppure
            restituire l’auto secondo le condizioni del contratto.
          </p>
        </InfoBox>
      </div>

      <div className="mt-8">
        <FAQ
          items={[
            {
              question: "Qual è la differenza tra TAN e TAEG?",
              answer:
                "Il TAN rappresenta il tasso di interesse applicato al capitale. Il TAEG comprende anche molte spese e offre una misura più completa del costo del finanziamento.",
            },
            {
              question: "La maxi rata riduce gli interessi?",
              answer:
                "Non necessariamente. Riduce le rate mensili perché una parte del capitale viene rimandata alla fine, ma quella somma continua generalmente a produrre interessi.",
            },
            {
              question: "Posso lasciare vuoto l’anticipo?",
              answer:
                "Sì. Se non versi un anticipo, il prezzo intero dell’auto viene considerato come capitale finanziato.",
            },
            {
              question: "Il risultato coincide con il preventivo della finanziaria?",
              answer:
                "Non sempre. Il simulatore usa il TAN e le spese inserite, mentre un contratto reale può includere commissioni, assicurazioni, servizi aggiuntivi e condizioni specifiche.",
            },
            {
              question: "Una durata maggiore conviene?",
              answer:
                "Riduce la rata mensile, ma normalmente aumenta il costo totale degli interessi. La soluzione migliore dipende dal tuo budget e dalla sostenibilità della rata.",
            },
          ]}
        />
      </div>
    </ToolLayout>
  );
}