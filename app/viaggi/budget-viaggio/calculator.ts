export type TravelBudgetInput = {
  people: number;
  days: number;
  transportCost: number;
  accommodationCost: number;
  foodCost: number;
  activitiesCost: number;
  localTransportCost: number;
  extraCost: number;
};

export type TravelBudgetResult = {
  totalCost: number;
  costPerPerson: number;
  costPerDay: number;
  costPerPersonPerDay: number;
  fixedCosts: number;
  variableCosts: number;
  breakdown: {
    transport: number;
    accommodation: number;
    food: number;
    activities: number;
    localTransport: number;
    extras: number;
  };
};

export function calculateTravelBudget({
  people,
  days,
  transportCost,
  accommodationCost,
  foodCost,
  activitiesCost,
  localTransportCost,
  extraCost,
}: TravelBudgetInput): TravelBudgetResult {
  if (people <= 0) {
    throw new Error("Il numero di persone deve essere maggiore di zero.");
  }

  if (days <= 0) {
    throw new Error("Il numero di giorni deve essere maggiore di zero.");
  }

  const values = [
    transportCost,
    accommodationCost,
    foodCost,
    activitiesCost,
    localTransportCost,
    extraCost,
  ];

  if (values.some((value) => value < 0)) {
    throw new Error("I costi non possono essere negativi.");
  }

  const fixedCosts =
    transportCost +
    accommodationCost;

  const variableCosts =
    foodCost +
    activitiesCost +
    localTransportCost +
    extraCost;

  const totalCost = fixedCosts + variableCosts;

  return {
    totalCost,
    costPerPerson: totalCost / people,
    costPerDay: totalCost / days,
    costPerPersonPerDay: totalCost / people / days,
    fixedCosts,
    variableCosts,
    breakdown: {
      transport: transportCost,
      accommodation: accommodationCost,
      food: foodCost,
      activities: activitiesCost,
      localTransport: localTransportCost,
      extras: extraCost,
    },
  };
}