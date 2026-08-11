export type Sex = "male" | "female";

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very_active";

export type CalorieNeedsInput = {
  sex: Sex;
  age: number;
  weightKg: number;
  heightCm: number;
  activityLevel: ActivityLevel;
};

export type CalorieNeedsResult = {
  bmr: number;
  activityMultiplier: number;
  maintenanceCalories: number;
  mildDeficitCalories: number;
  moderateDeficitCalories: number;
  mildSurplusCalories: number;
};

const ACTIVITY_MULTIPLIERS: Record<ActivityLevel, number> = {
  sedentary: 1.2,
  light: 1.375,
  moderate: 1.55,
  active: 1.725,
  very_active: 1.9,
};

export function calculateCalorieNeeds({
  sex,
  age,
  weightKg,
  heightCm,
  activityLevel,
}: CalorieNeedsInput): CalorieNeedsResult {
  if (age < 18 || age > 100) {
    throw new Error(
      "Inserisci un'età valida compresa tra 18 e 100 anni."
    );
  }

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

  const bmr =
    sex === "male"
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const activityMultiplier =
    ACTIVITY_MULTIPLIERS[activityLevel];

  const maintenanceCalories =
    bmr * activityMultiplier;

  const mildDeficitCalories =
    maintenanceCalories * 0.9;

  const moderateDeficitCalories =
    maintenanceCalories * 0.8;

  const mildSurplusCalories =
    maintenanceCalories * 1.1;

  return {
    bmr,
    activityMultiplier,
    maintenanceCalories,
    mildDeficitCalories,
    moderateDeficitCalories,
    mildSurplusCalories,
  };
}