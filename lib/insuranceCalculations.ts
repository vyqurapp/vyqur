import type {
  AnalisiAssicurazione,
  CopertureAssicurative,
  PreventivoAssicurazione,
} from "../types/insurance";

export function contaCoperture(
  coperture: CopertureAssicurative
): number {
  return Object.values(coperture).filter(Boolean).length;
}

export function trovaPreventivoPiuEconomico(
  preventivi: PreventivoAssicurazione[]
): PreventivoAssicurazione {
  return [...preventivi].sort(
    (a, b) => a.premioAnnuale - b.premioAnnuale
  )[0];
}

export function trovaPreventivoPiuCompleto(
  preventivi: PreventivoAssicurazione[]
): PreventivoAssicurazione {
  return [...preventivi].sort((a, b) => {
    const differenzaCoperture =
      contaCoperture(b.coperture) -
      contaCoperture(a.coperture);

    if (differenzaCoperture !== 0) {
      return differenzaCoperture;
    }

    return a.premioAnnuale - b.premioAnnuale;
  })[0];
}

export function analizzaPreventivi(
  preventivi: PreventivoAssicurazione[]
): AnalisiAssicurazione {
  if (preventivi.length < 2) {
    throw new Error(
      "Servono almeno due preventivi per effettuare il confronto."
    );
  }

  const preventivoPiuEconomico =
    trovaPreventivoPiuEconomico(preventivi);

  const preventivoPiuCompleto =
    trovaPreventivoPiuCompleto(preventivi);

  const differenzaPrezzo =
    preventivoPiuCompleto.premioAnnuale -
    preventivoPiuEconomico.premioAnnuale;

  const copertureAggiuntive =
    contaCoperture(preventivoPiuCompleto.coperture) -
    contaCoperture(preventivoPiuEconomico.coperture);

  let consiglio = "";

  if (
    preventivoPiuEconomico.id ===
    preventivoPiuCompleto.id
  ) {
    consiglio =
      `${preventivoPiuEconomico.nome} è sia il preventivo più economico ` +
      `sia quello con il maggior numero di coperture.`;
  } else if (copertureAggiuntive <= 0) {
    consiglio =
      `${preventivoPiuEconomico.nome} costa meno e non offre meno coperture ` +
      `rispetto al preventivo più costoso.`;
  } else if (differenzaPrezzo <= 0) {
    consiglio =
      `${preventivoPiuCompleto.nome} offre più coperture senza costare di più.`;
  } else {
    const costoPerCopertura =
      differenzaPrezzo / copertureAggiuntive;

    consiglio =
      `${preventivoPiuCompleto.nome} costa ${differenzaPrezzo.toFixed(2)} € ` +
      `in più rispetto a ${preventivoPiuEconomico.nome}, ma aggiunge ` +
      `${copertureAggiuntive} coperture. Ogni copertura aggiuntiva costa ` +
      `circa ${costoPerCopertura.toFixed(2)} €.`;
  }

  return {
    preventivoPiuEconomicoId:
      preventivoPiuEconomico.id,
    preventivoPiuCompletoId:
      preventivoPiuCompleto.id,
    differenzaPrezzo,
    copertureAggiuntive,
    consiglio,
  };
}