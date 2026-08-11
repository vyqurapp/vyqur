export type BmiInput = {
  weightKg: number;
  heightCm: number;
};

export type BmiCategory =
  | "sottopeso"
  | "normopeso"
  | "sovrappeso"
  | "obesita";

export type BmiResult = {
  bmi: number;
  category: BmiCategory;
  healthyWeightMin: number;
  healthyWeightMax: number;
};

export function calculateBmi({
  weightKg,
  heightCm,
}: BmiInput): BmiResult {
  if (weightKg <= 0) {
    throw new Error(
      "Il peso deve essere maggiore di zero."
    );
  }

  if (heightCm <= 0) {
    throw new Error(
      "L'altezza deve essere maggiore di zero."
    );
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  let category: BmiCategory;

  if (bmi < 18.5) {
    category = "sottopeso";
  } else if (bmi < 25) {
    category = "normopeso";
  } else if (bmi < 30) {
    category = "sovrappeso";
  } else {
    category = "obesita";
  }

  const healthyWeightMin =
    18.5 * heightM * heightM;

  const healthyWeightMax =
    24.9 * heightM * heightM;

  return {
    bmi,
    category,
    healthyWeightMin,
    healthyWeightMax,
  };
}