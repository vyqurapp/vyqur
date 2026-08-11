"use client";

import { useMemo, useState } from "react";

import CurrencyInput from "../../../components/finance/CurrencyInput";
import PercentageInput from "../../../components/finance/PercentageInput";
import SummaryCard from "../../../components/finance/SummaryCard";

import Alert from "../../../components/ui/Alert";
import Card from "../../../components/ui/Card";
import Divider from "../../../components/ui/Divider";

import ToolActions from "../../../components/tool-template/ToolActions";
import ToolFormCard from "../../../components/tool-template/ToolFormCard";
import ToolResultsSection from "../../../components/tool-template/ToolResultsSection";
import ToolTemplate from "../../../components/tool-template/ToolTemplate";

import {
  formattaEuro,
  formattaPercentuale,
} from "../../../lib/formatters";
import {
  numeroNonNegativo,
  numeroPositivo,
} from "../../../lib/numbers";

import {
  calculateSalary,
  type SalaryResult,
} from "./calculator";

const faqItems = [
  {
    question: "Il netto calcolato è identico alla busta paga?",
    answer:
      "No. È una stima. Il netto reale può cambiare in base a contratto, contributi, addizionali territoriali, detrazioni personali, bonus, familiari a carico e altre voci presenti in busta paga.",
  },
  {
    question: "Cos’è la RAL?",
    answer:
      "La RAL è la Retribuzione Annua Lorda, cioè il totale lordo teorico percepito in un anno prima di contributi e imposte.",
  },
  {
    question: "Perché devo indicare 12, 13 o 14 mensilità?",
    answer:
      "Perché il netto annuale stimato viene suddiviso per il numero di mensilità previste dal contratto, così puoi vedere una stima del netto medio per busta paga.",
  },
  {
    question: "Perché contributi e addizionali sono modificabili?",
    answer:
      "Perché possono variare in base alla situazione lavorativa e al territorio. Vyqur ti permette di adattare la simulazione senza fingere che esista un valore unico valido per tutti.",
  },
  {
    question: "Posso usare questo calcolo per confrontare due offerte di lavoro?",
    answer:
      "Sì, come confronto indicativo. Per una decisione definitiva conviene verificare CCNL, livello, benefit, premi, welfare, straordinari, addizionali e condizioni contrattuali reali.",
  },
];

export default function StipendioPage() {
  const [grossAnnualSalary, setGrossAnnualSalary] = useState("");
  const [monthlyPayments, setMonthlyPayments] = useState("13");
  const [employeeContributionRate, setEmployeeContributionRate] =
  useState("");
const [regionalTaxRate, setRegionalTaxRate] = useState("");
const [municipalTaxRate, setMunicipalTaxRate] = useState("");
  const [result, setResult] = useState<SalaryResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const ral = numeroPositivo(grossAnnualSalary);
    const mensilita = numeroPositivo(monthlyPayments);
    const contributi = numeroNonNegativo(employeeContributionRate);
    const regionale = numeroNonNegativo(regionalTaxRate);
    const comunale = numeroNonNegativo(municipalTaxRate);

    if (ral === null) {
      setError("Inserisci una RAL maggiore di zero.");
      setResult(null);
      return;
    }

    if (
      mensilita === null ||
      !Number.isInteger(mensilita) ||
      ![12, 13, 14].includes(mensilita)
    ) {
      setError("Le mensilità devono essere 12, 13 oppure 14.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateSalary({
        grossAnnualSalary: ral,
        monthlyPayments: mensilita,
        employeeContributionRate: contributi,
        regionalTaxRate: regionale,
        municipalTaxRate: comunale,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare lo stipendio netto."
      );
      setResult(null);
    }
  }

  function reset() {
    setGrossAnnualSalary("");
    setMonthlyPayments("13");
    setEmployeeContributionRate("");
    setRegionalTaxRate("");
    setMunicipalTaxRate("");
    setResult(null);
    setError("");
  }

  const monthlyBreakdown = useMemo(() => {
    if (!result) {
      return null;
    }

    const mensilita = Number(monthlyPayments);

    return {
      gross: result.grossAnnualSalary / mensilita,
      contributions: result.employeeContributions / mensilita,
      taxes: result.totalTaxes / mensilita,
      exemptSum: result.employmentExemptSum / mensilita,
      net: result.estimatedNetMonthlySalary,
    };
  }, [result, monthlyPayments]);

  return (
    <ToolTemplate
      category="Lavoro"
      categoryHref="/lavoro"
      icon="💵"
      title="Calcola lo stipendio netto"
      description="Parti dalla RAL e ottieni una stima del netto annuale e mensile considerando contributi, IRPEF, detrazioni e addizionali."
      currentToolId="stipendio"
      badge="Stipendio netto"
      secondaryBadge="Stima 2026"
      faqItems={faqItems}
    >
      <Alert title="Stima, non busta paga ufficiale" icon="ℹ️" variant="info">
        <p>
          Il netto reale dipende da molte variabili personali e contrattuali.
          Vyqur ti mostra una simulazione trasparente, lasciando modificabili
          contributi e addizionali.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati dello stipendio"
          description="Inserisci la RAL e personalizza le aliquote se conosci i valori applicati alla tua situazione."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="RAL"
              value={grossAnnualSalary}
              onChange={setGrossAnnualSalary}
              placeholder="Es. 30.000"
              description="Retribuzione annua lorda."
            />

            <div>
              <label className="mb-2 block text-sm font-black text-slate-950">
                Mensilità
              </label>

              <select
                value={monthlyPayments}
                onChange={(event) => setMonthlyPayments(event.target.value)}
                className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-4 text-lg font-semibold text-slate-950 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              >
                <option value="12">12 mensilità</option>
                <option value="13">13 mensilità</option>
                <option value="14">14 mensilità</option>
              </select>

              <p className="mt-2 text-sm leading-6 text-slate-700">
                Seleziona il numero di mensilità previsto dal contratto.
              </p>
            </div>

            <PercentageInput
              label="Contributi a carico del lavoratore"
              value={employeeContributionRate}
              onChange={setEmployeeContributionRate}
              placeholder="Es. 9,19"
              description="Valore modificabile per adattare la stima."
            />

            <PercentageInput
              label="Addizionale regionale"
              value={regionalTaxRate}
              onChange={setRegionalTaxRate}
              placeholder="Es. 1,23"
              description="Valore indicativo e modificabile."
            />

            <PercentageInput
              label="Addizionale comunale"
              value={municipalTaxRate}
              onChange={setMunicipalTaxRate}
              placeholder="Es. 0,8"
              description="Valore indicativo e modificabile."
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
            onCalculate={calculate}
            onReset={reset}
            calculateLabel="Calcola il netto"
          />
        </ToolFormCard>
      </div>

      {result && monthlyBreakdown && (
        <>
          <ToolResultsSection
            eyebrow="Netto mensile stimato"
            title={formattaEuro(result.estimatedNetMonthlySalary)}
            description={`Media teorica su ${monthlyPayments} mensilità.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="Netto annuale"
                value={formattaEuro(result.estimatedNetAnnualSalary)}
                icon="💵"
                highlighted
              />

              <SummaryCard
                title="Lordo mensile"
                value={formattaEuro(result.grossMonthlySalary)}
                icon="🧾"
              />

              <SummaryCard
                title="Contributi"
                value={formattaEuro(result.employeeContributions)}
                icon="🏦"
              />

              <SummaryCard
                title="Imposte"
                value={formattaEuro(result.totalTaxes)}
                icon="📊"
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Il netto annuo stimato corrisponde a circa{" "}
                  <strong>
                    {formattaPercentuale(result.netPercentageOfGross)}
                  </strong>{" "}
                  della RAL.
                </p>

                <p className="mt-3">
                  Tra contributi e imposte l’incidenza complessiva stimata è
                  circa{" "}
                  <strong>
                    {formattaPercentuale(result.effectiveTaxRate)}
                  </strong>
                  .
                </p>
              </Alert>

              <Alert title="Attenzione al confronto mensile" icon="🧠" variant="warning">
                <p>
                  La tredicesima e l’eventuale quattordicesima possono avere
                  una composizione fiscale diversa dalla normale mensilità.
                  Questo valore è quindi una media annuale, non una replica
                  esatta di ogni busta paga.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Come si compone la stima
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Ecco le principali voci usate dal simulatore per passare dalla
              RAL al netto.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <SummaryCard
                title="Reddito imponibile"
                value={formattaEuro(result.taxableIncome)}
                icon="📄"
              />

              <SummaryCard
                title="IRPEF lorda"
                value={formattaEuro(result.grossIrpef)}
                icon="🧮"
              />

              <SummaryCard
                title="Detrazione lavoro dipendente"
                value={formattaEuro(result.employeeTaxDeduction)}
                icon="➖"
              />

              <SummaryCard
                title="Ulteriore detrazione"
                value={formattaEuro(result.additionalEmployeeDeduction)}
                icon="➖"
              />

              <SummaryCard
                title="Addizionale regionale"
                value={formattaEuro(result.regionalTax)}
                icon="📍"
              />

              <SummaryCard
                title="Addizionale comunale"
                value={formattaEuro(result.municipalTax)}
                icon="🏛️"
              />
            </div>

            {result.employmentExemptSum > 0 && (
              <div className="mt-6">
                <Alert
                  title="Somma esente stimata"
                  icon="✨"
                  variant="success"
                >
                  <p>
                    Il simulatore considera anche circa{" "}
                    <strong>
                      {formattaEuro(result.employmentExemptSum)}
                    </strong>{" "}
                    di somma esente collegata alla fascia di reddito utilizzata
                    nel calcolo.
                  </p>
                </Alert>
              </div>
            )}
          </section>

          <div className="mt-8">
            <Divider label="Media mensile" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Lordo
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(monthlyBreakdown.gross)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Contributi
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(monthlyBreakdown.contributions)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Imposte
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(monthlyBreakdown.taxes)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Somma esente
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(monthlyBreakdown.exemptSum)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Netto stimato
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(monthlyBreakdown.net)}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
          Guida al calcolo dello stipendio netto
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          Come calcolare lo stipendio netto dalla RAL
        </h2>

        <div className="mt-5 space-y-4 leading-8 text-slate-800">
          <p>
            Il <strong>calcolo dello stipendio netto</strong> parte dalla RAL,
            cioè la Retribuzione Annua Lorda, e considera le principali voci che
            riducono o modificano l'importo effettivamente percepito dal
            lavoratore, come contributi, IRPEF, detrazioni e addizionali.
          </p>

          <p>
            Con il simulatore Vyqur puoi passare dalla <strong>RAL al netto</strong>
            e ottenere una stima sia dello stipendio netto annuale sia del
            <strong> netto mensile</strong>, scegliendo 12, 13 o 14 mensilità.
            Il risultato mostra anche contributi e imposte stimati per rendere
            più chiaro il passaggio dal lordo al netto.
          </p>

          <h3 className="pt-2 text-xl font-black text-slate-950">
            Perché il netto reale può essere diverso
          </h3>

          <p>
            Due lavoratori con la stessa RAL possono ricevere importi netti
            differenti. CCNL, addizionali regionali e comunali, detrazioni,
            bonus, benefit, familiari a carico e altre voci della busta paga
            possono modificare il risultato finale. Per questo il calcolo
            fornito da Vyqur è una simulazione orientativa e non una busta paga
            ufficiale.
          </p>
        </div>
      </section>

      <div className="mt-8">
        <Alert
          title="Risultato indicativo"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il simulatore non sostituisce una busta paga, un consulente del
            lavoro o un calcolo fiscale ufficiale. Premi, welfare, familiari a
            carico, bonus, detrazioni personali, CCNL e altre voci possono
            modificare il netto reale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}