export function parseNumeroItaliano(valore: string): number {
  const pulito = valore
    .trim()
    .replace(/\s/g, "")
    .replace(/\./g, "")
    .replace(",", ".");

  const numero = Number(pulito);

  return Number.isFinite(numero) ? numero : Number.NaN;
}

export function numeroPositivo(valore: string): number | null {
  const numero = parseNumeroItaliano(valore);

  if (!Number.isFinite(numero) || numero <= 0) {
    return null;
  }

  return numero;
}

export function numeroNonNegativo(valore: string): number {
  const numero = parseNumeroItaliano(valore);

  if (!Number.isFinite(numero) || numero < 0) {
    return 0;
  }

  return numero;
}

export function annoValido(
  valore: string,
  annoMinimo = 1900,
  annoMassimo = new Date().getFullYear()
): number | null {
  const anno = Number(valore.trim());

  if (
    !Number.isInteger(anno) ||
    anno < annoMinimo ||
    anno > annoMassimo
  ) {
    return null;
  }

  return anno;
}

export function cavalliInKw(cavalli: number): number {
  return cavalli * 0.7355;
}

export function kwInCavalli(kw: number): number {
  return kw / 0.7355;
}