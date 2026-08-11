export type ImuCategory =
  | "A"
  | "A10"
  | "B"
  | "C1"
  | "C2_C6_C7"
  | "C3_C4_C5"
  | "D"
  | "D5";

export type ImuInput = {
  cadastralIncome: number;
  category: ImuCategory;
  municipalRate: number;
  ownershipPercentage: number;
  monthsPossessed: number;
  deduction: number;
  exempt: boolean;
};

export type ImuResult = {
  revaluedCadastralIncome: number;
  multiplier: number;
  taxableBase: number;
  grossAnnualTax: number;
  ownershipAdjustedTax: number;
  periodAdjustedTax: number;
  deductionApplied: number;
  estimatedImu: number;
};

const MULTIPLIERS: Record<ImuCategory, number> = {
  A: 160,
  A10: 80,
  B: 140,
  C1: 55,
  C2_C6_C7: 160,
  C3_C4_C5: 140,
  D: 65,
  D5: 80,
};

export function getImuMultiplier(category: ImuCategory): number {
  return MULTIPLIERS[category];
}

export function calculateImu({
  cadastralIncome,
  category,
  municipalRate,
  ownershipPercentage,
  monthsPossessed,
  deduction,
  exempt,
}: ImuInput): ImuResult {
  if (cadastralIncome <= 0) {
    throw new Error(
      "La rendita catastale deve essere maggiore di zero."
    );
  }

  if (municipalRate < 0 || municipalRate > 2) {
    throw new Error(
      "Inserisci un'aliquota IMU valida."
    );
  }

  if (
    ownershipPercentage <= 0 ||
    ownershipPercentage > 100
  ) {
    throw new Error(
      "La quota di possesso deve essere compresa tra 0% e 100%."
    );
  }

  if (
    !Number.isInteger(monthsPossessed) ||
    monthsPossessed < 1 ||
    monthsPossessed > 12
  ) {
    throw new Error(
      "I mesi di possesso devono essere compresi tra 1 e 12."
    );
  }

  if (deduction < 0) {
    throw new Error(
      "La detrazione non può essere negativa."
    );
  }

  const multiplier = getImuMultiplier(category);

  // Per i fabbricati iscritti in catasto, la rendita viene
  // rivalutata del 5% prima di applicare il moltiplicatore IMU.
  const revaluedCadastralIncome =
    cadastralIncome * 1.05;

  const taxableBase =
    revaluedCadastralIncome * multiplier;

  if (exempt) {
    return {
      revaluedCadastralIncome,
      multiplier,
      taxableBase,
      grossAnnualTax: 0,
      ownershipAdjustedTax: 0,
      periodAdjustedTax: 0,
      deductionApplied: 0,
      estimatedImu: 0,
    };
  }

  const grossAnnualTax =
    taxableBase * (municipalRate / 100);

  const ownershipAdjustedTax =
    grossAnnualTax * (ownershipPercentage / 100);

  const periodAdjustedTax =
    ownershipAdjustedTax * (monthsPossessed / 12);

  const deductionApplied =
    Math.min(deduction, periodAdjustedTax);

  const estimatedImu =
    Math.max(0, periodAdjustedTax - deductionApplied);

  return {
    revaluedCadastralIncome,
    multiplier,
    taxableBase,
    grossAnnualTax,
    ownershipAdjustedTax,
    periodAdjustedTax,
    deductionApplied,
    estimatedImu,
  };
}