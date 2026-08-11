export type CondoExpenseInput = {
  totalAnnualExpenses: number;
  ownershipThousandths: number;
  extraPersonalExpenses: number;
  annualPaymentsAlreadyMade: number;
};

export type CondoExpenseResult = {
  proportionalShare: number;
  totalDue: number;
  remainingBalance: number;
  monthlyAverage: number;
};

export function calculateCondoExpenses({
  totalAnnualExpenses,
  ownershipThousandths,
  extraPersonalExpenses,
  annualPaymentsAlreadyMade,
}: CondoExpenseInput): CondoExpenseResult {
  if (totalAnnualExpenses < 0) {
    throw new Error(
      "Le spese condominiali annuali non possono essere negative."
    );
  }

  if (
    ownershipThousandths < 0 ||
    ownershipThousandths > 1000
  ) {
    throw new Error(
      "I millesimi di proprietà devono essere compresi tra 0 e 1000."
    );
  }

  if (extraPersonalExpenses < 0) {
    throw new Error(
      "Le spese personali extra non possono essere negative."
    );
  }

  if (annualPaymentsAlreadyMade < 0) {
    throw new Error(
      "Gli importi già versati non possono essere negativi."
    );
  }

  const proportionalShare =
    totalAnnualExpenses *
    (ownershipThousandths / 1000);

  const totalDue =
    proportionalShare + extraPersonalExpenses;

  const remainingBalance =
    totalDue - annualPaymentsAlreadyMade;

  const monthlyAverage =
    totalDue / 12;

  return {
    proportionalShare,
    totalDue,
    remainingBalance,
    monthlyAverage,
  };
}