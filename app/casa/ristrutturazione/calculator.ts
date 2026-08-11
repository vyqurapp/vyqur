export type RenovationQuality =
  | "economica"
  | "standard"
  | "premium";

export type RenovationInput = {
  areaSqm: number;
  quality: RenovationQuality;
  demolitionCost: number;
  systemsCost: number;
  bathroomsCost: number;
  kitchenCost: number;
  windowsCost: number;
  flooringCost: number;
  paintingCost: number;
  otherCosts: number;
  contingencyRate: number;
};

export type RenovationResult = {
  baseCostPerSqm: number;
  baseRenovationCost: number;
  additionalWorksCost: number;
  subtotal: number;
  contingencyAmount: number;
  totalEstimatedCost: number;
  averageCostPerSqm: number;
};

const BASE_COSTS: Record<RenovationQuality, number> = {
  economica: 450,
  standard: 750,
  premium: 1200,
};

export function getRenovationBaseCostPerSqm(
  quality: RenovationQuality
): number {
  return BASE_COSTS[quality];
}

export function calculateRenovation({
  areaSqm,
  quality,
  demolitionCost,
  systemsCost,
  bathroomsCost,
  kitchenCost,
  windowsCost,
  flooringCost,
  paintingCost,
  otherCosts,
  contingencyRate,
}: RenovationInput): RenovationResult {
  if (areaSqm <= 0) {
    throw new Error(
      "La superficie deve essere maggiore di zero."
    );
  }

  if (
    demolitionCost < 0 ||
    systemsCost < 0 ||
    bathroomsCost < 0 ||
    kitchenCost < 0 ||
    windowsCost < 0 ||
    flooringCost < 0 ||
    paintingCost < 0 ||
    otherCosts < 0
  ) {
    throw new Error(
      "I costi dei lavori non possono essere negativi."
    );
  }

  if (
    contingencyRate < 0 ||
    contingencyRate > 50
  ) {
    throw new Error(
      "La percentuale per imprevisti deve essere compresa tra 0% e 50%."
    );
  }

  const baseCostPerSqm =
    getRenovationBaseCostPerSqm(quality);

  const baseRenovationCost =
    areaSqm * baseCostPerSqm;

  const additionalWorksCost =
    demolitionCost +
    systemsCost +
    bathroomsCost +
    kitchenCost +
    windowsCost +
    flooringCost +
    paintingCost +
    otherCosts;

  const subtotal =
    baseRenovationCost + additionalWorksCost;

  const contingencyAmount =
    subtotal * (contingencyRate / 100);

  const totalEstimatedCost =
    subtotal + contingencyAmount;

  const averageCostPerSqm =
    totalEstimatedCost / areaSqm;

  return {
    baseCostPerSqm,
    baseRenovationCost,
    additionalWorksCost,
    subtotal,
    contingencyAmount,
    totalEstimatedCost,
    averageCostPerSqm,
  };
}