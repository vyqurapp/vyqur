export type EmployeeCostInput = {
  grossAnnualSalary: number;
  employerContributionRate: number;
  annualTfrRate: number;
  annualBenefits: number;
  annualBonuses: number;
  otherAnnualCosts: number;
};

export type EmployeeCostResult = {
  employerContributions: number;
  annualTfrAccrual: number;
  fixedGrossCost: number;
  variableCost: number;
  totalAnnualCost: number;
  totalMonthlyCost: number;
  costAboveRal: number;
  costAboveRalPercentage: number;
};

export function calculateEmployeeCost({
  grossAnnualSalary,
  employerContributionRate,
  annualTfrRate,
  annualBenefits,
  annualBonuses,
  otherAnnualCosts,
}: EmployeeCostInput): EmployeeCostResult {
  if (grossAnnualSalary <= 0) {
    throw new Error(
      "La RAL deve essere maggiore di zero."
    );
  }

  if (
    employerContributionRate < 0 ||
    employerContributionRate > 100
  ) {
    throw new Error(
      "L'aliquota contributiva aziendale deve essere compresa tra 0% e 100%."
    );
  }

  if (annualTfrRate < 0 || annualTfrRate > 20) {
    throw new Error(
      "L'aliquota TFR deve essere compresa tra 0% e 20%."
    );
  }

  if (
    annualBenefits < 0 ||
    annualBonuses < 0 ||
    otherAnnualCosts < 0
  ) {
    throw new Error(
      "Benefit, premi e altri costi non possono essere negativi."
    );
  }

  const employerContributions =
    grossAnnualSalary *
    (employerContributionRate / 100);

  const annualTfrAccrual =
    grossAnnualSalary *
    (annualTfrRate / 100);

  const fixedGrossCost =
    grossAnnualSalary +
    employerContributions +
    annualTfrAccrual;

  const variableCost =
    annualBenefits +
    annualBonuses +
    otherAnnualCosts;

  const totalAnnualCost =
    fixedGrossCost + variableCost;

  const totalMonthlyCost =
    totalAnnualCost / 12;

  const costAboveRal =
    totalAnnualCost - grossAnnualSalary;

  const costAboveRalPercentage =
    grossAnnualSalary > 0
      ? (costAboveRal / grossAnnualSalary) * 100
      : 0;

  return {
    employerContributions,
    annualTfrAccrual,
    fixedGrossCost,
    variableCost,
    totalAnnualCost,
    totalMonthlyCost,
    costAboveRal,
    costAboveRalPercentage,
  };
}