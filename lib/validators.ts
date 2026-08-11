export function campoObbligatorio(
  valore: string,
  nomeCampo: string
): string | null {
  if (!valore.trim()) {
    return `Inserisci ${nomeCampo}.`;
  }

  return null;
}

export function valorePositivo(
  valore: number,
  nomeCampo: string
): string | null {
  if (!Number.isFinite(valore) || valore <= 0) {
    return `${nomeCampo} deve essere maggiore di zero.`;
  }

  return null;
}

export function valoreNonNegativo(
  valore: number,
  nomeCampo: string
): string | null {
  if (!Number.isFinite(valore) || valore < 0) {
    return `${nomeCampo} non può essere negativo.`;
  }

  return null;
}

export function valoreCompresoTra(
  valore: number,
  minimo: number,
  massimo: number,
  nomeCampo: string
): string | null {
  if (!Number.isFinite(valore)) {
    return `${nomeCampo} non è valido.`;
  }

  if (valore < minimo || valore > massimo) {
    return `${nomeCampo} deve essere compreso tra ${minimo} e ${massimo}.`;
  }

  return null;
}

export function stringaMinima(
  valore: string,
  lunghezzaMinima: number,
  nomeCampo: string
): string | null {
  if (valore.trim().length < lunghezzaMinima) {
    return `${nomeCampo} deve contenere almeno ${lunghezzaMinima} caratteri.`;
  }

  return null;
}

export function almenoUnaSelezione(
  valori: boolean[],
  messaggio = "Seleziona almeno un'opzione."
): string | null {
  if (!valori.some(Boolean)) {
    return messaggio;
  }

  return null;
}

export function primoErrore(
  errori: Array<string | null>
): string | null {
  return errori.find((errore) => errore !== null) ?? null;
}