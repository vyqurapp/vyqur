export type SleepStatus =
  | "below"
  | "within"
  | "above"
  | "minimum_met";

export type SleepInput = {
  age: number;
  bedtime: string;
  wakeTime: string;
  sleepLatencyMinutes: number;
  awakeDuringNightMinutes: number;
  napMinutes: number;
};

export type SleepResult = {
  timeInBedMinutes: number;
  nightSleepMinutes: number;
  totalSleep24hMinutes: number;
  recommendedMinMinutes: number;
  recommendedMaxMinutes: number | null;
  recommendationLabel: string;
  status: SleepStatus;
  differenceFromMinimumMinutes: number;
};

function parseTime(value: string): number {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value.trim());

  if (!match) {
    throw new Error("Inserisci gli orari nel formato HH:MM.");
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (
    !Number.isInteger(hours) ||
    !Number.isInteger(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    throw new Error("Inserisci un orario valido.");
  }

  return hours * 60 + minutes;
}

function getSleepRecommendation(age: number) {
  if (!Number.isFinite(age) || age < 13 || age > 120) {
    throw new Error("Inserisci un'età compresa tra 13 e 120 anni.");
  }

  if (age <= 17) {
    return {
      min: 8 * 60,
      max: 10 * 60,
      label: "8–10 ore nelle 24 ore",
    };
  }

  if (age <= 60) {
    return {
      min: 7 * 60,
      max: null,
      label: "almeno 7 ore nelle 24 ore",
    };
  }

  if (age <= 64) {
    return {
      min: 7 * 60,
      max: 9 * 60,
      label: "7–9 ore nelle 24 ore",
    };
  }

  return {
    min: 7 * 60,
    max: 8 * 60,
    label: "7–8 ore nelle 24 ore",
  };
}

export function calculateSleep({
  age,
  bedtime,
  wakeTime,
  sleepLatencyMinutes,
  awakeDuringNightMinutes,
  napMinutes,
}: SleepInput): SleepResult {
  if (sleepLatencyMinutes < 0) {
    throw new Error(
      "I minuti necessari per addormentarsi non possono essere negativi."
    );
  }

  if (awakeDuringNightMinutes < 0) {
    throw new Error(
      "I minuti di veglia durante la notte non possono essere negativi."
    );
  }

  if (napMinutes < 0) {
    throw new Error("I minuti di sonnellino non possono essere negativi.");
  }

  const bedtimeMinutes = parseTime(bedtime);
  const wakeTimeMinutes = parseTime(wakeTime);

  let timeInBedMinutes = wakeTimeMinutes - bedtimeMinutes;

  if (timeInBedMinutes <= 0) {
    timeInBedMinutes += 24 * 60;
  }

  const nightSleepMinutes =
    timeInBedMinutes -
    sleepLatencyMinutes -
    awakeDuringNightMinutes;

  if (nightSleepMinutes <= 0) {
    throw new Error(
      "I minuti di veglia inseriti superano il tempo trascorso a letto."
    );
  }

  const totalSleep24hMinutes = nightSleepMinutes + napMinutes;

  const recommendation = getSleepRecommendation(age);

  let status: SleepStatus;

  if (totalSleep24hMinutes < recommendation.min) {
    status = "below";
  } else if (
    recommendation.max !== null &&
    totalSleep24hMinutes > recommendation.max
  ) {
    status = "above";
  } else if (recommendation.max === null) {
    status = "minimum_met";
  } else {
    status = "within";
  }

  return {
    timeInBedMinutes,
    nightSleepMinutes,
    totalSleep24hMinutes,
    recommendedMinMinutes: recommendation.min,
    recommendedMaxMinutes: recommendation.max,
    recommendationLabel: recommendation.label,
    status,
    differenceFromMinimumMinutes:
      totalSleep24hMinutes - recommendation.min,
  };
}