export type PaintingInput = {
  roomLength: number;
  roomWidth: number;
  roomHeight: number;

  doorsCount: number;
  doorWidth: number;
  doorHeight: number;

  windowsCount: number;
  windowWidth: number;
  windowHeight: number;

  paintCeiling: boolean;

  coats: number;
  paintCoveragePerLiter: number;
  paintPricePerLiter: number;

  laborCostPerSqm: number;
  otherCosts: number;
};

export type PaintingResult = {
  wallArea: number;
  ceilingArea: number;
  openingsArea: number;
  netPaintableArea: number;
  totalAreaWithCoats: number;

  litersNeeded: number;
  paintCost: number;
  laborCost: number;
  otherCosts: number;

  totalEstimatedCost: number;
  averageCostPerSqm: number;
};

export function calculatePainting({
  roomLength,
  roomWidth,
  roomHeight,

  doorsCount,
  doorWidth,
  doorHeight,

  windowsCount,
  windowWidth,
  windowHeight,

  paintCeiling,

  coats,
  paintCoveragePerLiter,
  paintPricePerLiter,

  laborCostPerSqm,
  otherCosts,
}: PaintingInput): PaintingResult {
  if (
    roomLength <= 0 ||
    roomWidth <= 0 ||
    roomHeight <= 0
  ) {
    throw new Error(
      "Lunghezza, larghezza e altezza devono essere maggiori di zero."
    );
  }

  if (
    doorsCount < 0 ||
    windowsCount < 0 ||
    doorWidth < 0 ||
    doorHeight < 0 ||
    windowWidth < 0 ||
    windowHeight < 0
  ) {
    throw new Error(
      "Porte, finestre e relative dimensioni non possono essere negative."
    );
  }

  if (
    coats <= 0 ||
    !Number.isInteger(coats)
  ) {
    throw new Error(
      "Il numero di mani deve essere un intero maggiore di zero."
    );
  }

  if (paintCoveragePerLiter <= 0) {
    throw new Error(
      "La resa della pittura deve essere maggiore di zero."
    );
  }

  if (
    paintPricePerLiter < 0 ||
    laborCostPerSqm < 0 ||
    otherCosts < 0
  ) {
    throw new Error(
      "I costi non possono essere negativi."
    );
  }

  const perimeter =
    2 * (roomLength + roomWidth);

  const wallArea =
    perimeter * roomHeight;

  const ceilingArea =
    paintCeiling
      ? roomLength * roomWidth
      : 0;

  const doorsArea =
    doorsCount * doorWidth * doorHeight;

  const windowsArea =
    windowsCount * windowWidth * windowHeight;

  const openingsArea =
    doorsArea + windowsArea;

  const netPaintableArea =
    Math.max(
      0,
      wallArea + ceilingArea - openingsArea
    );

  const totalAreaWithCoats =
    netPaintableArea * coats;

  const litersNeeded =
    totalAreaWithCoats / paintCoveragePerLiter;

  const paintCost =
    litersNeeded * paintPricePerLiter;

  const laborCost =
    netPaintableArea * laborCostPerSqm;

  const totalEstimatedCost =
    paintCost + laborCost + otherCosts;

  const averageCostPerSqm =
    netPaintableArea > 0
      ? totalEstimatedCost / netPaintableArea
      : 0;

  return {
    wallArea,
    ceilingArea,
    openingsArea,
    netPaintableArea,
    totalAreaWithCoats,

    litersNeeded,
    paintCost,
    laborCost,
    otherCosts,

    totalEstimatedCost,
    averageCostPerSqm,
  };
}