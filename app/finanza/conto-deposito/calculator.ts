export type DepositInput = {
  initialCapital: number;
  annualGrossRate: number;
  durationMonths: number;
  taxRate?: number;
  stampDutyRate?: number;
};

export type DepositResult = {
  initialCapital: number;
  grossInterest: number;
  taxOnInterest: number;
  stampDuty: number;
  netInterest: number;
  finalCapital: number;
  grossReturnPercentage: number;
  netReturnPercentage: number;
};

export function calculateDeposit({
  initialCapital,
  annualGrossRate,
  durationMonths,
  taxRate = 26,
  stampDutyRate = 0.2,
}: DepositInput): DepositResult {
  if (initialCapital <= 0) {
    throw new Error(
      "Il capitale iniziale deve essere maggiore di zero."
    );
  }

  if (annualGrossRate < 0) {
    throw new Error(
      "Il tasso lordo annuo non può essere negativo."
    );
  }

  if (
    !Number.isInteger(durationMonths) ||
    durationMonths <= 0
  ) {
    throw new Error(
      "La durata deve essere espressa in mesi interi."
    );
  }

  if (taxRate < 0 || taxRate > 100) {
    throw new Error(
      "L’aliquota fiscale deve essere compresa tra 0 e 100."
    );
  }

  if (stampDutyRate < 0 || stampDutyRate > 100) {
    throw new Error(
      "L’imposta di bollo deve essere compresa tra 0 e 100."
    );
  }

  const durationYears = durationMonths / 12;

  const grossInterest =
    initialCapital *
    (annualGrossRate / 100) *
    durationYears;

  const taxOnInterest =
    grossInterest * (taxRate / 100);

  const stampDuty =
    initialCapital *
    (stampDutyRate / 100) *
    durationYears;

  const netInterest =
    grossInterest -
    taxOnInterest -
    stampDuty;

  const finalCapital =
    initialCapital + netInterest;

  const grossReturnPercentage =
    (grossInterest / initialCapital) * 100;

  const netReturnPercentage =
    (netInterest / initialCapital) * 100;

  return {
    initialCapital,
    grossInterest,
    taxOnInterest,
    stampDuty,
    netInterest,
    finalCapital,
    grossReturnPercentage,
    netReturnPercentage,
  };
}