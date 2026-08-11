export type LoanInput = {
  amount: number;
  annualRate: number;
  durationMonths: number;
  initialCosts?: number;
};

export type LoanAmortizationRow = {
  installmentNumber: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
};

export type LoanResult = {
  amount: number;
  monthlyPayment: number;
  totalPayments: number;
  totalInterest: number;
  initialCosts: number;
  totalCost: number;
  interestPercentage: number;
  amortization: LoanAmortizationRow[];
};

export function calculateLoan({
  amount,
  annualRate,
  durationMonths,
  initialCosts = 0,
}: LoanInput): LoanResult {
  if (amount <= 0) {
    throw new Error(
      "L’importo del prestito deve essere maggiore di zero."
    );
  }

  if (
    !Number.isInteger(durationMonths) ||
    durationMonths <= 0
  ) {
    throw new Error(
      "La durata del prestito deve essere valida."
    );
  }

  if (annualRate < 0) {
    throw new Error(
      "Il TAN non può essere negativo."
    );
  }

  if (initialCosts < 0) {
    throw new Error(
      "Le spese iniziali non possono essere negative."
    );
  }

  const monthlyRate = annualRate / 100 / 12;

  const monthlyPayment =
    monthlyRate === 0
      ? amount / durationMonths
      : (amount * monthlyRate) /
        (1 - Math.pow(1 + monthlyRate, -durationMonths));

  const amortization: LoanAmortizationRow[] = [];

  let remainingBalance = amount;
  let totalInterest = 0;

  for (
    let installmentNumber = 1;
    installmentNumber <= durationMonths;
    installmentNumber += 1
  ) {
    const interest =
      monthlyRate === 0
        ? 0
        : remainingBalance * monthlyRate;

    let principal = monthlyPayment - interest;
    let payment = monthlyPayment;

    if (
      installmentNumber === durationMonths ||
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

  const totalPayments = amortization.reduce(
    (total, row) => total + row.payment,
    0
  );

  const totalCost =
    totalPayments + initialCosts;

  const interestPercentage =
    amount > 0
      ? (totalInterest / amount) * 100
      : 0;

  return {
    amount,
    monthlyPayment,
    totalPayments,
    totalInterest,
    initialCosts,
    totalCost,
    interestPercentage,
    amortization,
  };
}