"use client";

import { useMemo, useState } from "react";

import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import FAQ from "../../../components/FAQ";
import InfoBox from "../../../components/InfoBox";
import InputNumber from "../../../components/InputNumber";
import ResultCard from "../../../components/ResultCard";
import ToolLayout from "../../../components/ToolLayout";

import {
  formattaEuro,
  formattaNumero,
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

type FrequenzaVersamento = "mensile" | "annuale";
type FrequenzaCapitalizzazione = "mensile" | "annuale";

type RisultatoInteresseComposto = {
  capitaleFinale: number;
  capitaleIniziale: number;
  versamentiTotali: number;
  totaleVersato: number;
  interessiMaturati: number;
  crescitaPercentuale: number;
  rendimentoMedioAnnuo: number;
  anni: number;
};

type Scenario = {
  label: string;
  rendimento: number;
  capitaleFinale: number;
  interessiMaturati: number;
};

export default function InteresseCompostoPage() {
  const [capitaleIniziale, setCapitaleIniziale] = useState("");
  const [versamentoPeriodico, setVersamentoPeriodico] = useState("");
  const [rendimentoAnnuo, setRendimentoAnnuo] = useState("");
  const [durataAnni, setDurataAnni] = useState("");
  const [frequenzaVersamento, setFrequenzaVersamento] =
    useState<FrequenzaVersamento>("mensile");
  const [frequenzaCapitalizzazione, setFrequenzaCapitalizzazione] =
    useState<FrequenzaCapitalizzazione>("mensile");

  const [risultato, setRisultato] =
    useState<RisultatoInteresseComposto | null>(null);
  const [errore, setErrore] = useState("");

  function calcolaCapitaleFinale({
    capitale,
    versamento,
    rendimentoPercentuale,
    anni,
    frequenzaVers,
    frequenzaCap,
  }: {
    capitale: number;
    versamento: number;
    rendimentoPercentuale: number;
    anni: number;
    frequenzaVers: FrequenzaVersamento;
    frequenzaCap: FrequenzaCapitalizzazione;
  }) {
    const periodiCapitalizzazione = frequenzaCap === "mensile" ? 12 : 1;
    const tassoPerPeriodo =
      rendimentoPercentuale / 100 / periodiCapitalizzazione;
    const numeroPeriodi = anni * periodiCapitalizzazione;

    let valoreFinale = capitale;

    for (let periodo = 1; periodo <= numeroPeriodi; periodo += 1) {
      valoreFinale *= 1 + tassoPerPeriodo;

      const meseCorrente =
        frequenzaCap === "mensile" ? periodo : periodo * 12;

      const deveVersare =
        frequenzaVers === "mensile"
          ? frequenzaCap === "mensile"
          : meseCorrente % 12 === 0;

      if (deveVersare) {
        valoreFinale += versamento;
      }
    }

    return valoreFinale;
  }

  function calcola() {
    const capitale = numeroNonNegativo(capitaleIniziale);
    const versamento = numeroNonNegativo(versamentoPeriodico);
    const rendimento = numeroNonNegativo(rendimentoAnnuo);
    const anni = numeroPositivo(durataAnni);

    if (capitale === 0 && versamento === 0) {
      setErrore(
        "Inserisci almeno un capitale iniziale oppure un versamento periodico."
      );
      setRisultato(null);
      return;
    }

    if (anni === null || !Number.isInteger(anni)) {
      setErrore("Inserisci una durata valida espressa in anni interi.");
      setRisultato(null);
      return;
    }

    if (anni < 1 || anni > 60) {
      setErrore("La durata deve essere compresa tra 1 e 60 anni.");
      setRisultato(null);
      return;
    }

    if (rendimento > 50) {
      setErrore(
        "Controlla il rendimento inserito: sembra superiore al 50% annuo."
      );
      setRisultato(null);
      return;
    }

    const capitaleFinale = calcolaCapitaleFinale({
      capitale,
      versamento,
      rendimentoPercentuale: rendimento,
      anni,
      frequenzaVers: frequenzaVersamento,
      frequenzaCap: frequenzaCapitalizzazione,
    });

    const numeroVersamenti =
      frequenzaVersamento === "mensile" ? anni * 12 : anni;

    const versamentiTotali = versamento * numeroVersamenti;
    const totaleVersato = capitale + versamentiTotali;
    const interessiMaturati = capitaleFinale - totaleVersato;
    const crescitaPercentuale =
      totaleVersato > 0
        ? (interessiMaturati / totaleVersato) * 100
        : 0;

    const rendimentoMedioAnnuo =
      totaleVersato > 0 && capitaleFinale > 0
        ? (Math.pow(capitaleFinale / totaleVersato, 1 / anni) - 1) * 100
        : 0;

    setErrore("");
    setRisultato({
      capitaleFinale,
      capitaleIniziale: capitale,
      versamentiTotali,
      totaleVersato,
      interessiMaturati,
      crescitaPercentuale,
      rendimentoMedioAnnuo,
      anni,
    });
  }

  function reset() {
    setCapitaleIniziale("");
    setVersamentoPeriodico("");
    setRendimentoAnnuo("");
    setDurataAnni("");
    setFrequenzaVersamento("mensile");
    setFrequenzaCapitalizzazione("mensile");
    setRisultato(null);
    setErrore("");
  }

  const scenari = useMemo<Scenario[]>(() => {
    if (!risultato) {
      return [];
    }

    const capitale = numeroNonNegativo(capitaleIniziale);
    const versamento = numeroNonNegativo(versamentoPeriodico);
    const anni = risultato.anni;
    const rendimentoBase = numeroNonNegativo(rendimentoAnnuo);

    const rendimenti = [
      Math.max(rendimentoBase - 2, 0),
      rendimentoBase,
      rendimentoBase + 2,
    ];

    return rendimenti.map((rendimento, indice) => {
      const capitaleFinale = calcolaCapitaleFinale({
        capitale,
        versamento,
        rendimentoPercentuale: rendimento,
        anni,
        frequenzaVers: frequenzaVersamento,
        frequenzaCap: frequenzaCapitalizzazione,
      });

      const numeroVersamenti =
        frequenzaVersamento === "mensile" ? anni * 12 : anni;
      const totaleVersato = capitale + versamento * numeroVersamenti;

      return {
        label:
          indice === 0
            ? "Scenario prudente"
            : indice === 1
              ? "Scenario inserito"
              : "Scenario favorevole",
        rendimento,
        capitaleFinale,
        interessiMaturati: capitaleFinale - totaleVersato,
      };
    });
  }, [
    risultato,
    capitaleIniziale,
    versamentoPeriodico,
    rendimentoAnnuo,
    frequenzaVersamento,
    frequenzaCapitalizzazione,
  ]);

  return (
    <ToolLayout
      category="Finanza"
      categoryHref="/finanza"
      icon="📈"
      title="Calcola l’interesse composto"
      description="Simula la crescita di un capitale nel tempo, con o senza versamenti periodici, e scopri quanto incidono rendimento e durata."
    >
      <div className="mb-6 flex flex-wrap gap-3">
        <Badge>Interesse composto</Badge>
        <Badge variant="slate">Simulazione finanziaria</Badge>
      </div>

      <InfoBox title="Come leggere il risultato" icon="ℹ️">
        <p>
          Il calcolo mostra uno scenario teorico basato su un rendimento
          costante. Nella realtà i rendimenti possono cambiare nel tempo e
          possono essere anche negativi.
        </p>
      </InfoBox>

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <div className="grid gap-6 sm:grid-cols-2">
          <InputNumber
            label="Capitale iniziale"
            value={capitaleIniziale}
            onChange={setCapitaleIniziale}
            placeholder="Es. 5.000"
            suffix="€"
          />

          <InputNumber
            label="Versamento periodico"
            value={versamentoPeriodico}
            onChange={setVersamentoPeriodico}
            placeholder="Es. 100"
            suffix="€"
          />

          <InputNumber
            label="Rendimento annuo ipotizzato"
            value={rendimentoAnnuo}
            onChange={setRendimentoAnnuo}
            placeholder="Es. 6"
            suffix="%"
          />

          <InputNumber
            label="Durata"
            value={durataAnni}
            onChange={setDurataAnni}
            placeholder="Es. 20"
            suffix="anni"
          />

          <CampoSelect
            label="Frequenza dei versamenti"
            value={frequenzaVersamento}
            onChange={(valore) =>
              setFrequenzaVersamento(valore as FrequenzaVersamento)
            }
            options={[
              { value: "mensile", label: "Mensile" },
              { value: "annuale", label: "Annuale" },
            ]}
          />

          <CampoSelect
            label="Capitalizzazione degli interessi"
            value={frequenzaCapitalizzazione}
            onChange={(valore) =>
              setFrequenzaCapitalizzazione(
                valore as FrequenzaCapitalizzazione
              )
            }
            options={[
              { value: "mensile", label: "Mensile" },
              { value: "annuale", label: "Annuale" },
            ]}
          />
        </div>

        <p className="mt-5 text-sm leading-6 text-slate-800">
          Capitale iniziale e versamento periodico sono alternativi: puoi
          inserirne uno solo oppure entrambi.
        </p>

        {errore && (
          <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-4 font-bold text-red-800">
            {errore}
          </div>
        )}

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <Button onClick={calcola} larghezzaCompleta>
            Calcola la crescita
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
              Capitale finale stimato
            </p>

            <p className="mt-3 text-5xl font-black tracking-tight text-slate-950">
              {formattaEuro(risultato.capitaleFinale)}
            </p>

            <p className="mt-3 font-bold text-slate-800">
              dopo {risultato.anni} anni
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <ResultCard
                icon="💶"
                title="Totale versato"
                value={formattaEuro(risultato.totaleVersato)}
              />

              <ResultCard
                icon="📈"
                title="Interessi maturati"
                value={formattaEuro(risultato.interessiMaturati)}
                highlighted
              />

              <ResultCard
                icon="📊"
                title="Crescita sul versato"
                value={formattaPercentuale(
                  risultato.crescitaPercentuale
                )}
              />

              <ResultCard
                icon="🏁"
                title="Capitale iniziale"
                value={formattaEuro(risultato.capitaleIniziale)}
              />

              <ResultCard
                icon="🔁"
                title="Versamenti complessivi"
                value={formattaEuro(risultato.versamentiTotali)}
              />

              <ResultCard
                icon="🧮"
                title="Rendimento medio effettivo"
                value={formattaPercentuale(
                  risultato.rendimentoMedioAnnuo
                )}
                description="Indicatore medio calcolato sul totale versato."
              />
            </div>

            <div className="mt-6">
              <InfoBox title="Analisi Vyqur" icon="💡">
                <p>
                  In questo scenario avresti versato{" "}
                  <strong>{formattaEuro(risultato.totaleVersato)}</strong> e
                  maturato circa{" "}
                  <strong>
                    {formattaEuro(risultato.interessiMaturati)}
                  </strong>{" "}
                  grazie all’effetto combinato di rendimento, durata e
                  reinvestimento degli interessi.
                </p>

                {risultato.anni >= 15 && (
                  <p className="mt-3">
                    La durata è uno dei fattori più importanti: oltre una certa
                    soglia, gli interessi maturati iniziano a generare a loro
                    volta una parte crescente del risultato.
                  </p>
                )}
              </InfoBox>
            </div>
          </section>

          <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-black text-slate-950">
              Confronto tra scenari
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Guarda come cambia il risultato con un rendimento annuo inferiore
              o superiore di 2 punti percentuali.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {scenari.map((scenario, indice) => (
                <div
                  key={scenario.label}
                  className={`rounded-2xl border p-5 ${
                    indice === 1
                      ? "border-blue-400 bg-blue-50"
                      : "border-slate-200 bg-slate-50"
                  }`}
                >
                  <p className="text-sm font-black uppercase tracking-wider text-blue-600">
                    {scenario.label}
                  </p>

                  <p className="mt-3 text-3xl font-black text-slate-950">
                    {formattaEuro(scenario.capitaleFinale)}
                  </p>

                  <p className="mt-1 text-sm font-bold text-slate-800">
                    con rendimento annuo del{" "}
                    {formattaNumero(scenario.rendimento, 1)}%
                  </p>

                  <p className="mt-5 text-sm text-slate-800">
                    Interessi:{" "}
                    <strong>
                      {formattaEuro(scenario.interessiMaturati)}
                    </strong>
                  </p>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      <div className="mt-8">
        <InfoBox
          title="Attenzione alle ipotesi di rendimento"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Un rendimento medio non significa che ogni anno avrà lo stesso
            risultato. Costi, imposte, inflazione e oscillazioni dei mercati
            possono ridurre il valore finale reale.
          </p>
        </InfoBox>
      </div>

      <div className="mt-8">
        <FAQ
          items={[
            {
              question: "Che cos’è l’interesse composto?",
              answer:
                "È il meccanismo per cui gli interessi maturati vengono reinvestiti e, nei periodi successivi, producono a loro volta nuovi interessi.",
            },
            {
              question: "Il rendimento inserito è garantito?",
              answer:
                "No. È soltanto un’ipotesi utilizzata per la simulazione. Gli investimenti reali possono ottenere rendimenti diversi o perdite.",
            },
            {
              question: "Meglio versamenti mensili o annuali?",
              answer:
                "A parità di importo complessivo, versare prima può lasciare più tempo al capitale per maturare rendimenti. Tuttavia dipende dalla disponibilità economica e dallo strumento utilizzato.",
            },
            {
              question: "Sono incluse imposte e commissioni?",
              answer:
                "No. Questa prima versione mostra una crescita lorda teorica. Costi e tassazione dipendono dal prodotto finanziario scelto.",
            },
            {
              question: "Perché la durata incide così tanto?",
              answer:
                "Perché più tempo rimane investito il capitale, più cicli di reinvestimento degli interessi possono verificarsi.",
            },
          ]}
        />
      </div>
    </ToolLayout>
  );
}

function CampoSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-950">
        {label}
      </label>

      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}