export type TfrInput = {
  grossAnnualSalary: number;
  yearsWorked: number;
  monthsWorked: number;
  previousTfr: number;
  inflationRate: number;
};

export type TfrResult = {
  grossAnnualSalary: number;
  annualTfr: number;
  currentPeriodTfr: number;
  previousTfr: number;
  revaluationRate: number;
  previousTfrRevaluation: number;
  estimatedTfr: number;
  totalServiceMonths: number;
};

export function calculateTfr({
  grossAnnualSalary,
  yearsWorked,
  monthsWorked,
  previousTfr,
  inflationRate,
}: TfrInput): TfrResult {
  if (grossAnnualSalary <= 0) {
    throw new Error("La retribuzione annua deve essere maggiore di zero.");
  }

  if (!Number.isInteger(yearsWorked) || yearsWorked < 0 || yearsWorked > 60) {
    throw new Error("Inserisci un numero valido di anni lavorati.");
  }

  if (
    !Number.isInteger(monthsWorked) ||
    monthsWorked < 0 ||
    monthsWorked > 11
  ) {
    throw new Error("I mesi aggiuntivi devono essere compresi tra 0 e 11.");
  }

  if (yearsWorked === 0 && monthsWorked === 0) {
    throw new Error("Inserisci almeno un mese di anzianità.");
  }

  if (previousTfr < 0) {
    throw new Error("Il TFR già maturato non può essere negativo.");
  }

  if (inflationRate < 0 || inflationRate > 30) {
    throw new Error(
      "Inserisci un tasso di inflazione compreso tra 0% e 30%."
    );
  }

  const totalServiceMonths =
    yearsWorked * 12 + monthsWorked;

  // Stima della quota TFR annua:
  // retribuzione utile / 13,5
  const annualTfr =
    grossAnnualSalary / 13.5;

  const currentPeriodTfr =
    annualTfr * (totalServiceMonths / 12);

  // Rivalutazione teorica del TFR già accantonato:
  // 1,5% fisso + 75% dell'inflazione.
  const revaluationRate =
    1.5 + inflationRate * 0.75;

  const previousTfrRevaluation =
    previousTfr * (revaluationRate / 100);

  const estimatedTfr =
    currentPeriodTfr +
    previousTfr +
    previousTfrRevaluation;

  return {
    grossAnnualSalary,
    annualTfr,
    currentPeriodTfr,
    previousTfr,
    revaluationRate,
    previousTfrRevaluation,
    estimatedTfr,
    totalServiceMonths,
  };
}