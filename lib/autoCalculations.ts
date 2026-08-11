export type RisultatoCarburante = {
  distanzaTotale: number;
  litriConsumati: number;
  costoTotale: number;
  costoKm: number;
  tempoOre?: number;
  risparmioDieciCentesimi: number;
};

export function calcolaCostoCarburante({
  distanza,
  consumoLitri100Km,
  prezzoLitro,
  andataRitorno = false,
  velocitaMedia,
}: {
  distanza: number;
  consumoLitri100Km: number;
  prezzoLitro: number;
  andataRitorno?: boolean;
  velocitaMedia?: number;
}): RisultatoCarburante {
  const distanzaTotale = andataRitorno ? distanza * 2 : distanza;
  const litriConsumati =
    (distanzaTotale * consumoLitri100Km) / 100;
  const costoTotale = litriConsumati * prezzoLitro;
  const costoKm = costoTotale / distanzaTotale;

  return {
    distanzaTotale,
    litriConsumati,
    costoTotale,
    costoKm,
    tempoOre:
      velocitaMedia && velocitaMedia > 0
        ? distanzaTotale / velocitaMedia
        : undefined,
    risparmioDieciCentesimi: litriConsumati * 0.1,
  };
}

export type VoceCostoAuto = {
  nome: string;
  importo: number;
};

export type RisultatoCostoAnnuale = {
  carburante: number;
  altriCosti: number;
  totaleAnnuale: number;
  totaleMensile: number;
  totaleGiornaliero: number;
  costoKm: number;
  vocePrincipale: {
    nome: string;
    importo: number;
    percentuale: number;
  };
};

export function calcolaCostoAnnualeAuto({
  chilometriAnnui,
  consumoLitri100Km,
  prezzoLitro,
  bollo = 0,
  assicurazione = 0,
  manutenzione = 0,
  parcheggi = 0,
  pedaggi = 0,
  altreSpese = 0,
}: {
  chilometriAnnui: number;
  consumoLitri100Km: number;
  prezzoLitro: number;
  bollo?: number;
  assicurazione?: number;
  manutenzione?: number;
  parcheggi?: number;
  pedaggi?: number;
  altreSpese?: number;
}): RisultatoCostoAnnuale {
  const carburante =
    (chilometriAnnui * consumoLitri100Km * prezzoLitro) / 100;

  const voci: VoceCostoAuto[] = [
    { nome: "Carburante", importo: carburante },
    { nome: "Bollo", importo: bollo },
    { nome: "Assicurazione", importo: assicurazione },
    { nome: "Manutenzione", importo: manutenzione },
    { nome: "Parcheggi", importo: parcheggi },
    { nome: "Pedaggi", importo: pedaggi },
    { nome: "Altre spese", importo: altreSpese },
  ];

  const altriCosti = voci
    .filter((voce) => voce.nome !== "Carburante")
    .reduce((totale, voce) => totale + voce.importo, 0);

  const totaleAnnuale = carburante + altriCosti;

  const vocePrincipale = [...voci].sort(
    (a, b) => b.importo - a.importo
  )[0];

  return {
    carburante,
    altriCosti,
    totaleAnnuale,
    totaleMensile: totaleAnnuale / 12,
    totaleGiornaliero: totaleAnnuale / 365,
    costoKm: totaleAnnuale / chilometriAnnui,
    vocePrincipale: {
      nome: vocePrincipale.nome,
      importo: vocePrincipale.importo,
      percentuale:
        totaleAnnuale > 0
          ? (vocePrincipale.importo / totaleAnnuale) * 100
          : 0,
    },
  };
}

export type TariffaBollo = {
  fino100: number;
  oltre100: number;
};

export function calcolaBolloBase(
  potenzaKw: number,
  tariffa: TariffaBollo
): number {
  const kwFino100 = Math.min(potenzaKw, 100);
  const kwOltre100 = Math.max(potenzaKw - 100, 0);

  return (
    kwFino100 * tariffa.fino100 +
    kwOltre100 * tariffa.oltre100
  );
}

export function calcolaSuperbollo({
  potenzaKw,
  annoCostruzione,
  annoCorrente = new Date().getFullYear(),
}: {
  potenzaKw: number;
  annoCostruzione: number;
  annoCorrente?: number;
}): number {
  const kwEccedenti = Math.max(potenzaKw - 185, 0);

  if (kwEccedenti === 0) {
    return 0;
  }

  const etaVeicolo = annoCorrente - annoCostruzione;

  let tariffaPerKw = 20;

  if (etaVeicolo >= 20) {
    tariffaPerKw = 0;
  } else if (etaVeicolo >= 15) {
    tariffaPerKw = 3;
  } else if (etaVeicolo >= 10) {
    tariffaPerKw = 6;
  } else if (etaVeicolo >= 5) {
    tariffaPerKw = 12;
  }

  return kwEccedenti * tariffaPerKw;
}