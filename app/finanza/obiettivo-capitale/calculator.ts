export type CapitalGoalInput = {
  targetCapital: number;
  initialCapital: number;
  annualReturn: number;
  durationYears: number;
};

export type CapitalGoalResult = {
  targetCapital: number;
  initialCapital: number;
  requiredMonthlyContribution: number;
  totalContributions: number;
  totalInvested: number;
  estimatedGrowth: number;
  durationYears: number;
};

export function calculateCapitalGoal({
  targetCapital,
  initialCapital,
  annualReturn,
  durationYears,
}: CapitalGoalInput): CapitalGoalResult {
  if (targetCapital <= 0) {
    throw new Error(
      "L’obiettivo di capitale deve essere maggiore di zero."
    );
  }

  if (initialCapital < 0) {
    throw new Error(
      "Il capitale iniziale non può essere negativo."
    );
  }

  if (
    !Number.isInteger(durationYears) ||
    durationYears <= 0
  ) {
    throw new Error(
      "La durata deve essere espressa in anni interi."
    );
  }

  if (annualReturn < 0) {
    throw new Error(
      "Il rendimento annuo non può essere negativo."
    );
  }

  const totalMonths = durationYears * 12;
  const monthlyRate = annualReturn / 100 / 12;

  const futureValueInitial =
    monthlyRate === 0
      ? initialCapital
      : initialCapital *
        Math.pow(1 + monthlyRate, totalMonths);

  const remainingTarget =
    targetCapital - futureValueInitial;

  const requiredMonthlyContribution =
    remainingTarget <= 0
      ? 0
      : monthlyRate === 0
        ? remainingTarget / totalMonths
        : remainingTarget /
          (
            (Math.pow(1 + monthlyRate, totalMonths) - 1) /
            monthlyRate
          );

  const totalContributions =
    requiredMonthlyContribution * totalMonths;

  const totalInvested =
    initialCapital + totalContributions;

  const estimatedGrowth =
    targetCapital - totalInvested;

  return {
    targetCapital,
    initialCapital,
    requiredMonthlyContribution,
    totalContributions,
    totalInvested,
    estimatedGrowth,
    durationYears,
  };
}