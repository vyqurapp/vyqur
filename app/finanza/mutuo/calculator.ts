export type MortgageInput = {
  propertyPrice: number;
  downPayment: number;
  annualRate: number;
  durationYears: number;
  initialCosts?: number;
};

export type AmortizationRow = {
  installmentNumber: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
};

export type MortgageResult = {
  loanAmount: number;
  monthlyPayment: number;
  totalPayments: number;
  totalInterest: number;
  totalCost: number;
  interestPercentage: number;
  amortization: AmortizationRow[];
};

export function calculateMortgage({
  propertyPrice,
  downPayment,
  annualRate,
  durationYears,
  initialCosts = 0,
}: MortgageInput): MortgageResult {
  const loanAmount = propertyPrice - downPayment;
  const numberOfPayments = durationYears * 12;
  const monthlyRate = annualRate / 100 / 12;

  if (loanAmount <= 0) {
    throw new Error(
      "L'importo del mutuo deve essere maggiore di zero."
    );
  }

  if (
    !Number.isInteger(numberOfPayments) ||
    numberOfPayments <= 0
  ) {
    throw new Error(
      "La durata del mutuo deve essere valida."
    );
  }

  const monthlyPayment =
    monthlyRate === 0
      ? loanAmount / numberOfPayments
      : (loanAmount * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -numberOfPayments));

  const amortization: AmortizationRow[] = [];

  let remainingBalance = loanAmount;
  let totalInterest = 0;

  for (
    let installmentNumber = 1;
    installmentNumber <= numberOfPayments;
    installmentNumber += 1
  ) {
    const interest =
      monthlyRate === 0
        ? 0
        : remainingBalance * monthlyRate;

    let principal = monthlyPayment - interest;
    let payment = monthlyPayment;

    if (
      installmentNumber === numberOfPayments ||
      principal > remainingBalance
    ) {
      principal = remainingBalance;
      payment = principal + interest;
    }

    remainingBalance = Math.max(
      remainingBalance - principal,
      0
    );

    totalInterest += interest;

    amortization.push({
      installmentNumber,
      payment,
      principal,
      interest,
      remainingBalance,
    });
  }

  const totalPayments =
    amortization.reduce(
      (total, row) => total + row.payment,
      0
    );

  const totalCost =
    downPayment +
    totalPayments +
    initialCosts;

  const interestPercentage =
    loanAmount > 0
      ? (totalInterest / loanAmount) * 100
      : 0;

  return {
    loanAmount,
    monthlyPayment,
    totalPayments,
    totalInterest,
    totalCost,
    interestPercentage,
    amortization,
  };
}