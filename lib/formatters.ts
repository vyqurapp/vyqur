export function formattaEuro(
  numero: number,
  cifreDecimali = 2
): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: cifreDecimali,
    maximumFractionDigits: cifreDecimali,
  }).format(numero);
}

export function formattaNumero(
  numero: number,
  cifreDecimali = 2
): string {
  return new Intl.NumberFormat("it-IT", {
    maximumFractionDigits: cifreDecimali,
  }).format(numero);
}

export function formattaPercentuale(
  numero: number,
  cifreDecimali = 1
): string {
  return `${formattaNumero(numero, cifreDecimali)}%`;
}

export function formattaChilometri(numero: number): string {
  return `${formattaNumero(numero, 2)} km`;
}

export function formattaLitri(numero: number): string {
  return `${formattaNumero(numero, 2)} L`;
}

export function formattaDurata(oreTotali: number): string {
  const minutiTotali = Math.round(oreTotali * 60);
  const ore = Math.floor(minutiTotali / 60);
  const minuti = minutiTotali % 60;

  if (ore === 0) {
    return `${minuti} min`;
  }

  if (minuti === 0) {
    return `${ore} h`;
  }

  return `${ore} h ${minuti} min`;
}