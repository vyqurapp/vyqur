export type RentVsBuyInput = {
  monthlyRent: number;
  annualRentGrowthRate: number;

  propertyPrice: number;
  downPayment: number;
  annualMortgageRate: number;
  mortgageYears: number;

  purchaseOneTimeCosts: number;
  annualOwnershipCosts: number;
  annualPropertyGrowthRate: number;

  comparisonYears: number;
};

export type RentVsBuyResult = {
  totalRentCost: number;
  totalMortgagePaid: number;
  totalOwnershipCosts: number;
  totalPurchaseCashOut: number;

  estimatedPropertyValue: number;
  estimatedRemainingMortgage: number;
  estimatedHomeEquity: number;

  effectiveBuyCost: number;
  difference: number;
  cheaperOption: "rent" | "buy" | "equal";
};

function calculateMonthlyMortgagePayment(
  principal: number,
  annualRate: number,
  years: number
): number {
  if (principal <= 0) {
    return 0;
  }

  const months = years * 12;

  if (annualRate === 0) {
    return principal / months;
  }

  const monthlyRate = annualRate / 100 / 12;

  return (
    principal *
    (monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1)
  );
}

function calculateRemainingMortgage(
  principal: number,
  annualRate: number,
  years: number,
  monthsPaid: number
): number {
  if (principal <= 0) {
    return 0;
  }

  const totalMonths = years * 12;

  if (monthsPaid >= totalMonths) {
    return 0;
  }

  if (annualRate === 0) {
    return principal * (1 - monthsPaid / totalMonths);
  }

  const monthlyRate = annualRate / 100 / 12;
  const payment = calculateMonthlyMortgagePayment(
    principal,
    annualRate,
    years
  );

  const remaining =
    principal * Math.pow(1 + monthlyRate, monthsPaid) -
    payment *
      ((Math.pow(1 + monthlyRate, monthsPaid) - 1) /
        monthlyRate);

  return Math.max(0, remaining);
}

export function calculateRentVsBuy({
  monthlyRent,
  annualRentGrowthRate,

  propertyPrice,
  downPayment,
  annualMortgageRate,
  mortgageYears,

  purchaseOneTimeCosts,
  annualOwnershipCosts,
  annualPropertyGrowthRate,

  comparisonYears,
}: RentVsBuyInput): RentVsBuyResult {
  if (monthlyRent < 0) {
    throw new Error(
      "Il canone mensile non può essere negativo."
    );
  }

  if (propertyPrice <= 0) {
    throw new Error(
      "Il prezzo dell'immobile deve essere maggiore di zero."
    );
  }

  if (downPayment < 0 || downPayment > propertyPrice) {
    throw new Error(
      "L'anticipo deve essere compreso tra 0 e il prezzo dell'immobile."
    );
  }

  if (mortgageYears <= 0) {
    throw new Error(
      "La durata del mutuo deve essere maggiore di zero."
    );
  }

  if (
    comparisonYears <= 0 ||
    !Number.isInteger(comparisonYears)
  ) {
    throw new Error(
      "Gli anni di confronto devono essere un numero intero maggiore di zero."
    );
  }

  if (
    annualRentGrowthRate < -10 ||
    annualRentGrowthRate > 20 ||
    annualMortgageRate < 0 ||
    annualMortgageRate > 30 ||
    annualPropertyGrowthRate < -20 ||
    annualPropertyGrowthRate > 30
  ) {
    throw new Error(
      "Controlla i tassi inseriti."
    );
  }

  if (
    purchaseOneTimeCosts < 0 ||
    annualOwnershipCosts < 0
  ) {
    throw new Error(
      "I costi di acquisto e gestione non possono essere negativi."
    );
  }

  let currentMonthlyRent = monthlyRent;
  let totalRentCost = 0;

  for (let year = 1; year <= comparisonYears; year += 1) {
    totalRentCost += currentMonthlyRent * 12;
    currentMonthlyRent *= 1 + annualRentGrowthRate / 100;
  }

  const mortgagePrincipal =
    propertyPrice - downPayment;

  const monthlyMortgagePayment =
    calculateMonthlyMortgagePayment(
      mortgagePrincipal,
      annualMortgageRate,
      mortgageYears
    );

  const comparisonMonths = comparisonYears * 12;
  const mortgageMonthsPaid = Math.min(
    comparisonMonths,
    mortgageYears * 12
  );

  const totalMortgagePaid =
    monthlyMortgagePayment * mortgageMonthsPaid;

  const totalOwnershipCosts =
    annualOwnershipCosts * comparisonYears;

  const totalPurchaseCashOut =
    downPayment +
    purchaseOneTimeCosts +
    totalMortgagePaid +
    totalOwnershipCosts;

  const estimatedPropertyValue =
    propertyPrice *
    Math.pow(
      1 + annualPropertyGrowthRate / 100,
      comparisonYears
    );

  const estimatedRemainingMortgage =
    calculateRemainingMortgage(
      mortgagePrincipal,
      annualMortgageRate,
      mortgageYears,
      comparisonMonths
    );

  const estimatedHomeEquity =
    estimatedPropertyValue -
    estimatedRemainingMortgage;

  const effectiveBuyCost =
    totalPurchaseCashOut - estimatedHomeEquity;

  const difference =
    totalRentCost - effectiveBuyCost;

  let cheaperOption: "rent" | "buy" | "equal" = "equal";

  if (difference > 0.01) {
    cheaperOption = "buy";
  } else if (difference < -0.01) {
    cheaperOption = "rent";
  }

  return {
    totalRentCost,
    totalMortgagePaid,
    totalOwnershipCosts,
    totalPurchaseCashOut,

    estimatedPropertyValue,
    estimatedRemainingMortgage,
    estimatedHomeEquity,

    effectiveBuyCost,
    difference,
    cheaperOption,
  };
}