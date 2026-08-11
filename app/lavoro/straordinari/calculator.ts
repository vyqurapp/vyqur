export type OvertimeInput = {
  grossMonthlySalary: number;
  monthlyWorkingHours: number;

  overtimeHours: number;
  overtimeIncrease: number;

  nightHours: number;
  nightIncrease: number;

  holidayHours: number;
  holidayIncrease: number;
};

export type OvertimeResult = {
  hourlyRate: number;

  overtimeBasePay: number;
  overtimeBonus: number;
  overtimeTotal: number;

  nightBasePay: number;
  nightBonus: number;
  nightTotal: number;

  holidayBasePay: number;
  holidayBonus: number;
  holidayTotal: number;

  totalExtraHours: number;
  totalBasePay: number;
  totalBonuses: number;
  totalExtraGrossPay: number;
};

export function calculateOvertime({
  grossMonthlySalary,
  monthlyWorkingHours,

  overtimeHours,
  overtimeIncrease,

  nightHours,
  nightIncrease,

  holidayHours,
  holidayIncrease,
}: OvertimeInput): OvertimeResult {
  if (grossMonthlySalary <= 0) {
    throw new Error(
      "Lo stipendio lordo mensile deve essere maggiore di zero."
    );
  }

  if (monthlyWorkingHours <= 0) {
    throw new Error(
      "Le ore lavorative mensili devono essere maggiori di zero."
    );
  }

  if (
    overtimeHours < 0 ||
    nightHours < 0 ||
    holidayHours < 0
  ) {
    throw new Error(
      "Le ore non possono essere negative."
    );
  }

  if (
    overtimeIncrease < 0 ||
    nightIncrease < 0 ||
    holidayIncrease < 0
  ) {
    throw new Error(
      "Le maggiorazioni non possono essere negative."
    );
  }

  const hourlyRate =
    grossMonthlySalary / monthlyWorkingHours;

  const overtimeBasePay =
    hourlyRate * overtimeHours;

  const overtimeBonus =
    overtimeBasePay *
    (overtimeIncrease / 100);

  const overtimeTotal =
    overtimeBasePay + overtimeBonus;

  const nightBasePay =
    hourlyRate * nightHours;

  const nightBonus =
    nightBasePay *
    (nightIncrease / 100);

  const nightTotal =
    nightBasePay + nightBonus;

  const holidayBasePay =
    hourlyRate * holidayHours;

  const holidayBonus =
    holidayBasePay *
    (holidayIncrease / 100);

  const holidayTotal =
    holidayBasePay + holidayBonus;

  const totalExtraHours =
    overtimeHours +
    nightHours +
    holidayHours;

  const totalBasePay =
    overtimeBasePay +
    nightBasePay +
    holidayBasePay;

  const totalBonuses =
    overtimeBonus +
    nightBonus +
    holidayBonus;

  const totalExtraGrossPay =
    overtimeTotal +
    nightTotal +
    holidayTotal;

  return {
    hourlyRate,

    overtimeBasePay,
    overtimeBonus,
    overtimeTotal,

    nightBasePay,
    nightBonus,
    nightTotal,

    holidayBasePay,
    holidayBonus,
    holidayTotal,

    totalExtraHours,
    totalBasePay,
    totalBonuses,
    totalExtraGrossPay,
  };
}