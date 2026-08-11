export type PensionInput = {
  currentGrossSalary: number;
  currentContributionYears: number;
  retirementAge: number;
  currentAge: number;
  contributionRate: number;
  annualSalaryGrowth: number;
  annualMontanteGrowth: number;
  transformationCoefficient: number;
};

export type PensionResult = {
  yearsRemaining: number;
  projectedFinalSalary: number;
  estimatedNewContributions: number;
  estimatedMontante: number;
  estimatedAnnualPension: number;
  estimatedMonthlyPension: number;
  replacementRate: number;
};

export function calculatePension({
  currentGrossSalary,
  currentContributionYears,
  retirementAge,
  currentAge,
  contributionRate,
  annualSalaryGrowth,
  annualMontanteGrowth,
  transformationCoefficient,
}: PensionInput): PensionResult {
  if (currentGrossSalary <= 0) {
    throw new Error(
      "La retribuzione annua deve essere maggiore di zero."
    );
  }

  if (currentAge < 18 || currentAge > 75) {
    throw new Error(
      "Inserisci un’età attuale valida."
    );
  }

  if (retirementAge <= currentAge || retirementAge > 75) {
    throw new Error(
      "L’età pensionabile deve essere superiore all’età attuale."
    );
  }

  if (
    currentContributionYears < 0 ||
    currentContributionYears > 60
  ) {
    throw new Error(
      "Inserisci un numero valido di anni di contributi."
    );
  }

  if (contributionRate < 0 || contributionRate > 50) {
    throw new Error(
      "L’aliquota contributiva deve essere compresa tra 0% e 50%."
    );
  }

  if (
    annualSalaryGrowth < -10 ||
    annualSalaryGrowth > 20
  ) {
    throw new Error(
      "Controlla la crescita annua della retribuzione."
    );
  }

  if (
    annualMontanteGrowth < -10 ||
    annualMontanteGrowth > 20
  ) {
    throw new Error(
      "Controlla il tasso di rivalutazione del montante."
    );
  }

  if (
    transformationCoefficient <= 0 ||
    transformationCoefficient > 15
  ) {
    throw new Error(
      "Inserisci un coefficiente di trasformazione valido."
    );
  }

  const yearsRemaining =
    retirementAge - currentAge;

  let salary = currentGrossSalary;
  let montante = 0;
  let estimatedNewContributions = 0;

  for (
    let year = 1;
    year <= yearsRemaining;
    year += 1
  ) {
    const annualContribution =
      salary * (contributionRate / 100);

    estimatedNewContributions += annualContribution;

    montante =
      montante *
        (1 + annualMontanteGrowth / 100) +
      annualContribution;

    salary *= 1 + annualSalaryGrowth / 100;
  }

  const estimatedPastMontante =
    currentGrossSalary *
    (contributionRate / 100) *
    currentContributionYears;

  const estimatedMontante =
    montante + estimatedPastMontante;

  const estimatedAnnualPension =
    estimatedMontante *
    (transformationCoefficient / 100);

  const estimatedMonthlyPension =
    estimatedAnnualPension / 13;

  const replacementRate =
    salary > 0
      ? (estimatedAnnualPension / salary) * 100
      : 0;

  return {
    yearsRemaining,
    projectedFinalSalary: salary,
    estimatedNewContributions,
    estimatedMontante,
    estimatedAnnualPension,
    estimatedMonthlyPension,
    replacementRate,
  };
}