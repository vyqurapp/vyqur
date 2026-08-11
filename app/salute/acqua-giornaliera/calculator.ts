export type HydrationInput = {
  weightKg: number;
  exerciseMinutes: number;
  hotWeather: boolean;
};

export type HydrationResult = {
  baseWaterMl: number;
  exerciseExtraMl: number;
  hotWeatherExtraMl: number;
  totalWaterMl: number;
  totalWaterLiters: number;
  glasses250Ml: number;
};

export function calculateDailyWater({
  weightKg,
  exerciseMinutes,
  hotWeather,
}: HydrationInput): HydrationResult {
  if (weightKg <= 0) {
    throw new Error(
      "Il peso deve essere maggiore di zero."
    );
  }

  if (exerciseMinutes < 0) {
    throw new Error(
      "I minuti di attività fisica non possono essere negativi."
    );
  }

  /*
    Stima pratica:
    - base: 30 ml per kg di peso corporeo
    - attività fisica: +350 ml ogni 30 minuti
    - clima caldo: +500 ml al giorno

    È una stima orientativa e non una raccomandazione clinica.
  */
  const baseWaterMl =
    weightKg * 30;

  const exerciseExtraMl =
    (exerciseMinutes / 30) * 350;

  const hotWeatherExtraMl =
    hotWeather ? 500 : 0;

  const totalWaterMl =
    baseWaterMl +
    exerciseExtraMl +
    hotWeatherExtraMl;

  const totalWaterLiters =
    totalWaterMl / 1000;

  const glasses250Ml =
    totalWaterMl / 250;

  return {
    baseWaterMl,
    exerciseExtraMl,
    hotWeatherExtraMl,
    totalWaterMl,
    totalWaterLiters,
    glasses250Ml,
  };
}