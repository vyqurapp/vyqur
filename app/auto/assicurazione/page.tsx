"use client";

import { useMemo, useState } from "react";

import Badge from "../../../components/Badge";
import Button from "../../../components/Button";
import ComparisonTable from "../../../components/ComparisonTable";
import FAQ from "../../../components/FAQ";
import InfoBox from "../../../components/InfoBox";
import PriceCard from "../../../components/PriceCard";
import ToolLayout from "../../../components/ToolLayout";

import { copertureDisponibili } from "../../../data/insuranceCoverages";
import {
  analizzaPreventivi,
  contaCoperture,
} from "../../../lib/insuranceCalculations";
import { formattaEuro } from "../../../lib/formatters";
import { primoErrore } from "../../../lib/validators";
import type {
  AnalisiAssicurazione,
  PreventivoAssicurazione,
} from "../../../types/insurance";

import PreventivoCard from "./PreventivoCard";

const preventivoVuoto = (
  id: string,
  nome: string
): PreventivoAssicurazione => ({
  id,
  nome,
  compagnia: "",
  premioAnnuale: 0,
  coperture: {
    rcAuto: true,
    furtoIncendio: false,
    cristalli: false,
    eventiNaturali: false,
    assistenzaStradale: false,
    tutelaLegale: false,
    kasko: false,
  },
});

export default function AssicurazionePage() {
  const [preventivi, setPreventivi] = useState<PreventivoAssicurazione[]>([
    preventivoVuoto("a", "Preventivo A"),
    preventivoVuoto("b", "Preventivo B"),
    preventivoVuoto("c", "Preventivo C"),
  ]);

  const [analisi, setAnalisi] = useState<AnalisiAssicurazione | null>(null);
  const [errore, setErrore] = useState("");

  function aggiornaPreventivo(
    indice: number,
    nuovoPreventivo: PreventivoAssicurazione
  ) {
    setPreventivi((correnti) =>
      correnti.map((preventivo, i) =>
        i === indice ? nuovoPreventivo : preventivo
      )
    );

    setAnalisi(null);
    setErrore("");
  }

  function validaPreventivo(preventivo: PreventivoAssicurazione) {
    return primoErrore([
      preventivo.nome.trim()
        ? null
        : "Inserisci il nome di ogni preventivo.",
      preventivo.compagnia.trim()
        ? null
        : `Inserisci la compagnia per ${preventivo.nome || "ogni preventivo"}.`,
      preventivo.premioAnnuale > 0
        ? null
        : `Inserisci un premio annuale valido per ${
            preventivo.nome || "ogni preventivo"
          }.`,
      preventivo.coperture.rcAuto
        ? null
        : `La RC Auto deve essere inclusa in ${
            preventivo.nome || "ogni preventivo"
          }.`,
    ]);
  }

  function confronta() {
    const errori = preventivi.map(validaPreventivo);
    const primo = errori.find((errore) => errore !== null);

    if (primo) {
      setErrore(primo);
      setAnalisi(null);
      return;
    }

    setErrore("");
    setAnalisi(analizzaPreventivi(preventivi));
  }

  function reset() {
    setPreventivi([
      preventivoVuoto("a", "Preventivo A"),
      preventivoVuoto("b", "Preventivo B"),
      preventivoVuoto("c", "Preventivo C"),
    ]);
    setAnalisi(null);
    setErrore("");
  }

  const preventivoEconomico = useMemo(
    () =>
      analisi
        ? preventivi.find(
            (preventivo) =>
              preventivo.id === analisi.preventivoPiuEconomicoId
          ) ?? null
        : null,
    [analisi, preventivi]
  );

  const preventivoCompleto = useMemo(
    () =>
      analisi
        ? preventivi.find(
            (preventivo) =>
              preventivo.id === analisi.preventivoPiuCompletoId
          ) ?? null
        : null,
    [analisi, preventivi]
  );

  const columns = preventivi.map((preventivo) => ({
    key: preventivo.id,
    label: preventivo.nome || "Preventivo",
  }));

  const rows = [
    {
      label: "Compagnia",
      values: Object.fromEntries(
        preventivi.map((preventivo) => [
          preventivo.id,
          preventivo.compagnia || "—",
        ])
      ),
    },
    {
      label: "Premio annuale",
      values: Object.fromEntries(
        preventivi.map((preventivo) => [
          preventivo.id,
          formattaEuro(preventivo.premioAnnuale),
        ])
      ),
    },
    ...copertureDisponibili.map((copertura) => ({
      label: copertura.nome,
      values: Object.fromEntries(
        preventivi.map((preventivo) => [
          preventivo.id,
          preventivo.coperture[copertura.key],
        ])
      ),
    })),
    {
      label: "Coperture incluse",
      values: Object.fromEntries(
        preventivi.map((preventivo) => [
          preventivo.id,
          `${contaCoperture(preventivo.coperture)}`,
        ])
      ),
    },
  ];

  return (
    <ToolLayout
      category="Auto"
      categoryHref="/auto"
      icon="🛡️"
      title="Confronta i preventivi RC Auto"
      description="Inserisci fino a tre preventivi assicurativi e confronta prezzo, compagnia e coperture per capire quale offre il miglior equilibrio."
    >
      <div className="mb-6 flex flex-wrap gap-3">
        <Badge>Comparatore RC Auto</Badge>
        <Badge variant="slate">3 preventivi</Badge>
      </div>

      <InfoBox title="Come usarlo" icon="ℹ️">
        <p>
          Inserisci i dati riportati nei preventivi reali ricevuti dalle
          compagnie. Vyqur non genera un prezzo assicurativo: ti aiuta a
          confrontare offerte già in tuo possesso.
        </p>
      </InfoBox>

      <div className="mt-8 space-y-6">
        {preventivi.map((preventivo, indice) => (
          <PreventivoCard
            key={preventivo.id}
            preventivo={preventivo}
            onChange={(nuovoPreventivo) =>
              aggiornaPreventivo(indice, nuovoPreventivo)
            }
          />
        ))}
      </div>

      {errore && (
        <div className="mt-7 rounded-2xl border border-red-200 bg-red-50 p-4 font-bold text-red-800">
          {errore}
        </div>
      )}

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <Button onClick={confronta} larghezzaCompleta>
          Confronta i preventivi
        </Button>

        <Button
          onClick={reset}
          variante="secondario"
          larghezzaCompleta
        >
          Reset
        </Button>
      </div>

      {analisi && preventivoEconomico && preventivoCompleto && (
        <>
          <section className="mt-10 rounded-3xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
              Risultato del confronto
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <PriceCard
                title="Più economico"
                price={formattaEuro(preventivoEconomico.premioAnnuale)}
                subtitle={`${preventivoEconomico.nome} · ${preventivoEconomico.compagnia}`}
                badge="Prezzo più basso"
                highlighted
              />

              <PriceCard
                title="Più completo"
                price={`${contaCoperture(
                  preventivoCompleto.coperture
                )} coperture`}
                subtitle={`${preventivoCompleto.nome} · ${preventivoCompleto.compagnia}`}
                badge="Più garanzie"
              />
            </div>

            <div className="mt-6">
              <InfoBox title="Analisi Vyqur" icon="💡">
                <p>{analisi.consiglio}</p>

                {analisi.preventivoPiuEconomicoId !==
                  analisi.preventivoPiuCompletoId && (
                  <p className="mt-3">
                    Differenza di prezzo:{" "}
                    <strong>{formattaEuro(analisi.differenzaPrezzo)}</strong>.
                    Coperture aggiuntive:{" "}
                    <strong>{analisi.copertureAggiuntive}</strong>.
                  </p>
                )}
              </InfoBox>
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Tabella di confronto
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Verifica rapidamente quali coperture sono incluse in ogni
              preventivo.
            </p>

            <div className="mt-6">
              <ComparisonTable columns={columns} rows={rows} />
            </div>
          </section>
        </>
      )}

      <div className="mt-8">
        <InfoBox
          title="Il prezzo non è tutto"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Prima di scegliere controlla anche massimali, franchigie,
            scoperti, esclusioni, limiti territoriali e condizioni di
            assistenza. Due coperture con lo stesso nome possono avere
            condizioni molto diverse.
          </p>
        </InfoBox>
      </div>

      <div className="mt-8">
        <FAQ
          items={[
            {
              question: "Vyqur calcola il prezzo della mia assicurazione?",
              answer:
                "No. Questo strumento confronta preventivi reali già ottenuti. Il prezzo RC dipende da molti dati personali e dal veicolo.",
            },
            {
              question: "Qual è il preventivo migliore?",
              answer:
                "Dipende dalle tue esigenze. Il più economico costa meno, mentre il più completo include più garanzie. Verifica sempre franchigie, massimali ed esclusioni.",
            },
            {
              question: "La Kasko è sempre conveniente?",
              answer:
                "Può essere utile per auto nuove o di valore elevato, ma il costo può essere importante. Conviene confrontare premio, franchigia e valore del veicolo.",
            },
            {
              question: "Cosa sono franchigia e scoperto?",
              answer:
                "La franchigia è una somma fissa che rimane a tuo carico. Lo scoperto è una percentuale del danno che non viene rimborsata.",
            },
            {
              question: "Posso confrontare solo due preventivi?",
              answer:
                "Questa prima versione richiede tre preventivi completi. In seguito potremo rendere il terzo facoltativo.",
            },
          ]}
        />
      </div>
    </ToolLayout>
  );
}