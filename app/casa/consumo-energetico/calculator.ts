export type EnergyConsumptionInput = {
  monthlyElectricityKwh: number;
  electricityPricePerKwh: number;
  fixedMonthlyElectricityCost: number;

  annualGasSmc: number;
  gasPricePerSmc: number;
  fixedMonthlyGasCost: number;

  otherAnnualEnergyCosts: number;
};

export type EnergyConsumptionResult = {
  annualElectricityKwh: number;
  annualElectricityVariableCost: number;
  annualElectricityFixedCost: number;
  annualElectricityCost: number;

  annualGasVariableCost: number;
  annualGasFixedCost: number;
  annualGasCost: number;

  totalAnnualEnergyCost: number;
  averageMonthlyEnergyCost: number;
  electricitySharePercentage: number;
  gasSharePercentage: number;
};

export function calculateEnergyConsumption({
  monthlyElectricityKwh,
  electricityPricePerKwh,
  fixedMonthlyElectricityCost,
  annualGasSmc,
  gasPricePerSmc,
  fixedMonthlyGasCost,
  otherAnnualEnergyCosts,
}: EnergyConsumptionInput): EnergyConsumptionResult {
  if (
    monthlyElectricityKwh < 0 ||
    electricityPricePerKwh < 0 ||
    fixedMonthlyElectricityCost < 0 ||
    annualGasSmc < 0 ||
    gasPricePerSmc < 0 ||
    fixedMonthlyGasCost < 0 ||
    otherAnnualEnergyCosts < 0
  ) {
    throw new Error(
      "Consumi e costi energetici non possono essere negativi."
    );
  }

  const annualElectricityKwh =
    monthlyElectricityKwh * 12;

  const annualElectricityVariableCost =
    annualElectricityKwh * electricityPricePerKwh;

  const annualElectricityFixedCost =
    fixedMonthlyElectricityCost * 12;

  const annualElectricityCost =
    annualElectricityVariableCost +
    annualElectricityFixedCost;

  const annualGasVariableCost =
    annualGasSmc * gasPricePerSmc;

  const annualGasFixedCost =
    fixedMonthlyGasCost * 12;

  const annualGasCost =
    annualGasVariableCost +
    annualGasFixedCost;

  const totalAnnualEnergyCost =
    annualElectricityCost +
    annualGasCost +
    otherAnnualEnergyCosts;

  const averageMonthlyEnergyCost =
    totalAnnualEnergyCost / 12;

  const electricitySharePercentage =
    totalAnnualEnergyCost > 0
      ? (annualElectricityCost / totalAnnualEnergyCost) * 100
      : 0;

  const gasSharePercentage =
    totalAnnualEnergyCost > 0
      ? (annualGasCost / totalAnnualEnergyCost) * 100
      : 0;

  return {
    annualElectricityKwh,
    annualElectricityVariableCost,
    annualElectricityFixedCost,
    annualElectricityCost,
    annualGasVariableCost,
    annualGasFixedCost,
    annualGasCost,
    totalAnnualEnergyCost,
    averageMonthlyEnergyCost,
    electricitySharePercentage,
    gasSharePercentage,
  };
}