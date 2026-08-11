export type LeaveInput = {
  annualVacationDays: number;
  vacationDaysTaken: number;
  vacationDaysCarriedOver: number;

  annualPermitHours: number;
  permitHoursUsed: number;
  permitHoursCarriedOver: number;

  weeklyWorkingHours: number;
  workingDaysPerWeek: number;
};

export type LeaveResult = {
  vacationDaysAvailable: number;
  vacationHoursAvailable: number;

  permitHoursAvailable: number;
  permitDaysEquivalent: number;

  totalAvailableHours: number;
  totalAvailableDaysEquivalent: number;

  averageDailyHours: number;
};

export function calculateLeave({
  annualVacationDays,
  vacationDaysTaken,
  vacationDaysCarriedOver,

  annualPermitHours,
  permitHoursUsed,
  permitHoursCarriedOver,

  weeklyWorkingHours,
  workingDaysPerWeek,
}: LeaveInput): LeaveResult {
  if (annualVacationDays < 0) {
    throw new Error(
      "I giorni di ferie annuali non possono essere negativi."
    );
  }

  if (vacationDaysTaken < 0) {
    throw new Error(
      "I giorni di ferie già utilizzati non possono essere negativi."
    );
  }

  if (vacationDaysCarriedOver < 0) {
    throw new Error(
      "Le ferie residue dell’anno precedente non possono essere negative."
    );
  }

  if (annualPermitHours < 0) {
    throw new Error(
      "Le ore di permesso annuali non possono essere negative."
    );
  }

  if (permitHoursUsed < 0) {
    throw new Error(
      "Le ore di permesso già utilizzate non possono essere negative."
    );
  }

  if (permitHoursCarriedOver < 0) {
    throw new Error(
      "Le ore di permesso residue non possono essere negative."
    );
  }

  if (weeklyWorkingHours <= 0) {
    throw new Error(
      "Le ore lavorative settimanali devono essere maggiori di zero."
    );
  }

  if (workingDaysPerWeek <= 0 || workingDaysPerWeek > 7) {
    throw new Error(
      "I giorni lavorativi settimanali devono essere compresi tra 1 e 7."
    );
  }

  const averageDailyHours =
    weeklyWorkingHours / workingDaysPerWeek;

  const vacationDaysAvailable =
    annualVacationDays +
    vacationDaysCarriedOver -
    vacationDaysTaken;

  const permitHoursAvailable =
    annualPermitHours +
    permitHoursCarriedOver -
    permitHoursUsed;

  const vacationHoursAvailable =
    vacationDaysAvailable * averageDailyHours;

  const permitDaysEquivalent =
    averageDailyHours > 0
      ? permitHoursAvailable / averageDailyHours
      : 0;

  const totalAvailableHours =
    vacationHoursAvailable + permitHoursAvailable;

  const totalAvailableDaysEquivalent =
    averageDailyHours > 0
      ? totalAvailableHours / averageDailyHours
      : 0;

  return {
    vacationDaysAvailable,
    vacationHoursAvailable,

    permitHoursAvailable,
    permitDaysEquivalent,

    totalAvailableHours,
    totalAvailableDaysEquivalent,

    averageDailyHours,
  };
}