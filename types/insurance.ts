export type CopertureAssicurative = {
  rcAuto: boolean;
  furtoIncendio: boolean;
  cristalli: boolean;
  eventiNaturali: boolean;
  assistenzaStradale: boolean;
  tutelaLegale: boolean;
  kasko: boolean;
};

export type PreventivoAssicurazione = {
  id: string;
  nome: string;
  compagnia: string;
  premioAnnuale: number;
  coperture: CopertureAssicurative;
};

export type AnalisiAssicurazione = {
  preventivoPiuEconomicoId: string;
  preventivoPiuCompletoId: string;
  differenzaPrezzo: number;
  copertureAggiuntive: number;
  consiglio: string;
};