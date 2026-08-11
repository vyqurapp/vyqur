export type PacInput = {
  initialCapital: number;
  periodicContribution: number;
  annualReturn: number;
  durationYears: number;
  contributionFrequency: "monthly" | "annual";
};

export type PacYearRow = {
  year: number;
  investedCapital: number;
  interestEarned: number;
  finalValue: number;
};

export type PacResult = {
  finalCapital: number;
  totalInvested: number;
  totalContributions: number;
  totalInterest: number;
  growthPercentage: number;
  annualRows: PacYearRow[];
};

export function calculatePac({
  initialCapital,
  periodicContribution,
  annualReturn,
  durationYears,
  contributionFrequency,
}: PacInput): PacResult {
  if (initialCapital < 0) {
    throw new Error(
      "Il capitale iniziale non può essere negativo."
    );
  }

  if (periodicContribution < 0) {
    throw new Error(
      "Il versamento periodico non può essere negativo."
    );
  }

  if (initialCapital === 0 && periodicContribution === 0) {
    throw new Error(
      "Inserisci almeno un capitale iniziale oppure un versamento periodico."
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

  const monthlyRate = annualReturn / 100 / 12;
  const totalMonths = durationYears * 12;

  let currentValue = initialCapital;
  let totalContributions = 0;

  const annualRows: PacYearRow[] = [];

  for (let month = 1; month <= totalMonths; month += 1) {
    currentValue *= 1 + monthlyRate;

    const shouldContribute =
      contributionFrequency === "monthly"
        ? true
        : month % 12 === 0;

    if (shouldContribute) {
      currentValue += periodicContribution;
      totalContributions += periodicContribution;
    }

    if (month % 12 === 0) {
      const year = month / 12;
      const investedCapital =
        initialCapital + totalContributions;

      annualRows.push({
        year,
        investedCapital,
        interestEarned:
          currentValue - investedCapital,
        finalValue: currentValue,
      });
    }
  }

  const totalInvested =
    initialCapital + totalContributions;

  const totalInterest =
    currentValue - totalInvested;

  const growthPercentage =
    totalInvested > 0
      ? (totalInterest / totalInvested) * 100
      : 0;

  return {
    finalCapital: currentValue,
    totalInvested,
    totalContributions,
    totalInterest,
    growthPercentage,
    annualRows,
  };
}