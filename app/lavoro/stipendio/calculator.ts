export type SalaryInput = {
  grossAnnualSalary: number;
  monthlyPayments: number;
  employeeContributionRate: number;
  regionalTaxRate: number;
  municipalTaxRate: number;
};

export type SalaryResult = {
  grossAnnualSalary: number;
  grossMonthlySalary: number;

  employeeContributions: number;
  taxableIncome: number;

  grossIrpef: number;
  employeeTaxDeduction: number;
  additionalEmployeeDeduction: number;
  netIrpef: number;

  regionalTax: number;
  municipalTax: number;

  employmentExemptSum: number;

  totalTaxes: number;
  totalDeductions: number;

  estimatedNetAnnualSalary: number;
  estimatedNetMonthlySalary: number;

  effectiveTaxRate: number;
  netPercentageOfGross: number;
};

function calculateGrossIrpef(taxableIncome: number): number {
  if (taxableIncome <= 0) {
    return 0;
  }

  if (taxableIncome <= 28000) {
    return taxableIncome * 0.23;
  }

  if (taxableIncome <= 50000) {
    return (
      28000 * 0.23 +
      (taxableIncome - 28000) * 0.33
    );
  }

  return (
    28000 * 0.23 +
    22000 * 0.33 +
    (taxableIncome - 50000) * 0.43
  );
}

function calculateEmployeeTaxDeduction(
  taxableIncome: number
): number {
  if (taxableIncome <= 0) {
    return 0;
  }

  let deduction = 0;

  if (taxableIncome <= 15000) {
    deduction = 1955;
  } else if (taxableIncome <= 28000) {
    deduction =
      1910 +
      1190 *
        ((28000 - taxableIncome) / 13000);
  } else if (taxableIncome <= 50000) {
    deduction =
      1910 *
      ((50000 - taxableIncome) / 22000);
  }

  if (
    taxableIncome > 25000 &&
    taxableIncome <= 35000
  ) {
    deduction += 65;
  }

  return Math.max(deduction, 0);
}

function calculateAdditionalEmployeeDeduction(
  taxableIncome: number
): number {
  if (
    taxableIncome > 20000 &&
    taxableIncome <= 32000
  ) {
    return 1000;
  }

  if (
    taxableIncome > 32000 &&
    taxableIncome <= 40000
  ) {
    return (
      1000 *
      ((40000 - taxableIncome) / 8000)
    );
  }

  return 0;
}

function calculateEmploymentExemptSum(
  taxableIncome: number
): number {
  if (taxableIncome <= 0 || taxableIncome > 20000) {
    return 0;
  }

  let percentage = 0;

  if (taxableIncome <= 8500) {
    percentage = 0.071;
  } else if (taxableIncome <= 15000) {
    percentage = 0.053;
  } else {
    percentage = 0.048;
  }

  return taxableIncome * percentage;
}

export function calculateSalary({
  grossAnnualSalary,
  monthlyPayments,
  employeeContributionRate,
  regionalTaxRate,
  municipalTaxRate,
}: SalaryInput): SalaryResult {
  if (grossAnnualSalary <= 0) {
    throw new Error(
      "La RAL deve essere maggiore di zero."
    );
  }

  if (
    !Number.isInteger(monthlyPayments) ||
    monthlyPayments < 12 ||
    monthlyPayments > 14
  ) {
    throw new Error(
      "Le mensilità devono essere 12, 13 o 14."
    );
  }

  if (
    employeeContributionRate < 0 ||
    employeeContributionRate > 30
  ) {
    throw new Error(
      "L’aliquota contributiva deve essere compresa tra 0% e 30%."
    );
  }

  if (
    regionalTaxRate < 0 ||
    regionalTaxRate > 5
  ) {
    throw new Error(
      "L’addizionale regionale deve essere compresa tra 0% e 5%."
    );
  }

  if (
    municipalTaxRate < 0 ||
    municipalTaxRate > 3
  ) {
    throw new Error(
      "L’addizionale comunale deve essere compresa tra 0% e 3%."
    );
  }

  const employeeContributions =
    grossAnnualSalary *
    (employeeContributionRate / 100);

  const taxableIncome = Math.max(
    grossAnnualSalary - employeeContributions,
    0
  );

  const grossIrpef =
    calculateGrossIrpef(taxableIncome);

  const employeeTaxDeduction =
    calculateEmployeeTaxDeduction(taxableIncome);

  const additionalEmployeeDeduction =
    calculateAdditionalEmployeeDeduction(
      taxableIncome
    );

  const netIrpef = Math.max(
    grossIrpef -
      employeeTaxDeduction -
      additionalEmployeeDeduction,
    0
  );

  const regionalTax =
    taxableIncome * (regionalTaxRate / 100);

  const municipalTax =
    taxableIncome * (municipalTaxRate / 100);

  const employmentExemptSum =
    calculateEmploymentExemptSum(taxableIncome);

  const totalTaxes =
    netIrpef +
    regionalTax +
    municipalTax;

  const totalDeductions =
    employeeContributions + totalTaxes;

  const estimatedNetAnnualSalary =
    grossAnnualSalary -
    totalDeductions +
    employmentExemptSum;

  const estimatedNetMonthlySalary =
    estimatedNetAnnualSalary / monthlyPayments;

  const effectiveTaxRate =
    grossAnnualSalary > 0
      ? (totalDeductions / grossAnnualSalary) * 100
      : 0;

  const netPercentageOfGross =
    grossAnnualSalary > 0
      ? (estimatedNetAnnualSalary /
          grossAnnualSalary) *
        100
      : 0;

  return {
    grossAnnualSalary,
    grossMonthlySalary:
      grossAnnualSalary / monthlyPayments,

    employeeContributions,
    taxableIncome,

    grossIrpef,
    employeeTaxDeduction,
    additionalEmployeeDeduction,
    netIrpef,

    regionalTax,
    municipalTax,

    employmentExemptSum,

    totalTaxes,
    totalDeductions,

    estimatedNetAnnualSalary,
    estimatedNetMonthlySalary,

    effectiveTaxRate,
    netPercentageOfGross,
  };
}