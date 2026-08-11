"use client";

import { useState } from "react";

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
  calculateEmployeeCost,
  type EmployeeCostResult,
} from "./calculator";

const faqItems = [
  {
    question: "Il costo aziendale coincide con la RAL?",
    answer:
      "No. Alla RAL si possono aggiungere contributi a carico del datore, TFR, premi, benefit e altri costi aziendali.",
  },
  {
    question: "Le percentuali contributive sono uguali per tutti?",
    answer:
      "No. Possono variare in base a settore, contratto, inquadramento, agevolazioni e altre condizioni. Per questo il simulatore lascia i valori modificabili.",
  },
  {
    question: "Il TFR è incluso nel calcolo?",
    answer:
      "Sì, tramite un'aliquota annua modificabile applicata alla RAL.",
  },
  {
    question: "Posso inserire benefit e premi?",
    answer:
      "Sì. Puoi aggiungere benefit annuali, premi e altri costi per ottenere una stima più completa.",
  },
  {
    question: "Il risultato è un dato ufficiale?",
    answer:
      "No. È una simulazione indicativa. Il costo effettivo dipende dalla situazione contributiva, fiscale e contrattuale del lavoratore.",
  },
];

export default function CostoDipendentePage() {
  const [grossAnnualSalary, setGrossAnnualSalary] = useState("");
  const [employerContributionRate, setEmployerContributionRate] =
    useState("");
  const [annualTfrRate, setAnnualTfrRate] = useState("");
  const [annualBenefits, setAnnualBenefits] = useState("");
  const [annualBonuses, setAnnualBonuses] = useState("");
  const [otherAnnualCosts, setOtherAnnualCosts] = useState("");

  const [result, setResult] = useState<EmployeeCostResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    const ral = numeroPositivo(grossAnnualSalary);
    const employerRate = numeroNonNegativo(employerContributionRate);
    const tfrRate = numeroNonNegativo(annualTfrRate);
    const benefits = numeroNonNegativo(annualBenefits);
    const bonuses = numeroNonNegativo(annualBonuses);
    const otherCosts = numeroNonNegativo(otherAnnualCosts);

    if (ral === null) {
      setError("Inserisci una RAL maggiore di zero.");
      setResult(null);
      return;
    }

    try {
      const nextResult = calculateEmployeeCost({
        grossAnnualSalary: ral,
        employerContributionRate: employerRate,
        annualTfrRate: tfrRate,
        annualBenefits: benefits,
        annualBonuses: bonuses,
        otherAnnualCosts: otherCosts,
      });

      setError("");
      setResult(nextResult);
    } catch (calculationError) {
      setError(
        calculationError instanceof Error
          ? calculationError.message
          : "Non è stato possibile calcolare il costo aziendale."
      );
      setResult(null);
    }
  }

  function reset() {
    setGrossAnnualSalary("");
    setEmployerContributionRate("");
    setAnnualTfrRate("");
    setAnnualBenefits("");
    setAnnualBonuses("");
    setOtherAnnualCosts("");
    setResult(null);
    setError("");
  }

  return (
    <ToolTemplate
      category="Lavoro"
      categoryHref="/lavoro"
      icon="🏢"
      title="Calcola il costo aziendale di un dipendente"
      description="Stima il costo annuo complessivo di un dipendente partendo dalla RAL e aggiungendo contributi, TFR, premi, benefit e altri costi."
      currentToolId="costo-dipendente"
      badge="Costo aziendale"
      secondaryBadge="Dipendente"
      faqItems={faqItems}
    >
      <Alert title="Stima personalizzabile" icon="ℹ️" variant="info">
        <p>
          Le percentuali e i costi accessori possono cambiare molto da un caso
          all'altro. Inserisci i dati coerenti con il contratto e con la
          situazione aziendale che vuoi simulare.
        </p>
      </Alert>

      <div className="mt-8">
        <ToolFormCard
          title="Dati del dipendente"
          description="Inserisci la RAL e i principali costi aggiuntivi sostenuti dall'azienda."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <CurrencyInput
              label="RAL"
              value={grossAnnualSalary}
              onChange={setGrossAnnualSalary}
              placeholder="Es. 30.000"
            />

            <PercentageInput
              label="Contributi a carico azienda"
              value={employerContributionRate}
              onChange={setEmployerContributionRate}
              placeholder="Es. 30"
              description="Percentuale indicativa e modificabile."
            />

            <PercentageInput
              label="Aliquota TFR annua"
              value={annualTfrRate}
              onChange={setAnnualTfrRate}
              placeholder="Es. 7,4"
              description="Valore modificabile per la simulazione."
            />

            <CurrencyInput
              label="Benefit annuali"
              value={annualBenefits}
              onChange={setAnnualBenefits}
              placeholder="Es. 1.500"
            />

            <CurrencyInput
              label="Premi annuali"
              value={annualBonuses}
              onChange={setAnnualBonuses}
              placeholder="Es. 2.000"
            />

            <CurrencyInput
              label="Altri costi annuali"
              value={otherAnnualCosts}
              onChange={setOtherAnnualCosts}
              placeholder="Es. 1.000"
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
            calculateLabel="Calcola il costo aziendale"
          />
        </ToolFormCard>
      </div>

      {result && (
        <>
          <ToolResultsSection
            eyebrow="Costo aziendale annuo stimato"
            title={formattaEuro(result.totalAnnualCost)}
            description={`Circa ${formattaEuro(
              result.totalMonthlyCost
            )} al mese come costo medio aziendale.`}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <SummaryCard
                title="RAL"
                value={formattaEuro(
                  numeroNonNegativo(grossAnnualSalary)
                )}
                icon="💼"
              />

              <SummaryCard
                title="Contributi azienda"
                value={formattaEuro(result.employerContributions)}
                icon="🏦"
              />

              <SummaryCard
                title="TFR annuo"
                value={formattaEuro(result.annualTfrAccrual)}
                icon="💰"
              />

              <SummaryCard
                title="Costo totale"
                value={formattaEuro(result.totalAnnualCost)}
                icon="🏢"
                highlighted
              />
            </div>

            <div className="mt-6">
              <Alert title="Analisi Vyqur" icon="💡" variant="info">
                <p>
                  Rispetto alla sola RAL, il costo aziendale stimato aumenta di
                  circa{" "}
                  <strong>{formattaEuro(result.costAboveRal)}</strong>,
                  cioè{" "}
                  <strong>
                    {formattaPercentuale(result.costAboveRalPercentage)}
                  </strong>{" "}
                  in più.
                </p>
              </Alert>
            </div>
          </ToolResultsSection>

          <section className="mt-8">
            <h2 className="text-2xl font-black text-slate-950">
              Composizione del costo
            </h2>

            <p className="mt-3 leading-7 text-slate-800">
              Il totale è formato dalla RAL più gli oneri e i costi accessori
              che hai inserito.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Costo fisso lordo
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.fixedGrossCost)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Comprende RAL, contributi a carico azienda e TFR stimato.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Costi variabili
                </p>

                <p className="mt-3 text-3xl font-black text-slate-950">
                  {formattaEuro(result.variableCost)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Somma di benefit, premi e altri costi annuali inseriti.
                </p>
              </Card>

              <Card variant="soft">
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Costo mensile medio
                </p>

                <p className="mt-3 text-3xl font-black text-blue-600">
                  {formattaEuro(result.totalMonthlyCost)}
                </p>

                <p className="mt-3 text-sm leading-6 text-slate-700">
                  Media mensile ottenuta dividendo il costo annuo per 12.
                </p>
              </Card>
            </div>
          </section>

          <div className="mt-8">
            <Divider label="Riepilogo costo dipendente" />
          </div>

          <Card className="mt-8" variant="soft">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  RAL
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(
                    numeroNonNegativo(grossAnnualSalary)
                  )}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Oneri + TFR
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(
                    result.employerContributions +
                      result.annualTfrAccrual
                  )}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Extra annuali
                </p>
                <p className="mt-2 text-2xl font-black text-slate-950">
                  {formattaEuro(result.variableCost)}
                </p>
              </div>

              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
                  Totale
                </p>
                <p className="mt-2 text-2xl font-black text-blue-600">
                  {formattaEuro(result.totalAnnualCost)}
                </p>
              </div>
            </div>
          </Card>
        </>
      )}

      <div className="mt-8">
        <Alert
          title="Risultato indicativo"
          icon="⚠️"
          variant="warning"
        >
          <p>
            Il simulatore non considera automaticamente tutte le possibili
            agevolazioni, riduzioni contributive, assicurazioni obbligatorie,
            fondi contrattuali o costi indiretti. Usa il risultato come stima,
            non come conteggio ufficiale.
          </p>
        </Alert>
      </div>
    </ToolTemplate>
  );
}