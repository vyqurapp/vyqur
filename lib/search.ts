import type { ToolItem } from "../data/tools";
import { searchAliases } from "../data/searchAliases";

function normalizzaTesto(testo: string): string {
  return testo
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function espandiParoleCercate(query: string): string[] {
  const queryNormalizzata = normalizzaTesto(query);

  const paroleOriginali = queryNormalizzata
    .split(/\s+/)
    .filter(Boolean);

  const paroleEspansa = new Set<string>(paroleOriginali);

  for (const [terminePrincipale, alias] of Object.entries(
    searchAliases
  )) {
    const termineNormalizzato = normalizzaTesto(terminePrincipale);

    const aliasNormalizzati = alias.map(normalizzaTesto);

    const queryContieneAlias = aliasNormalizzati.some(
      (aliasNormalizzato) =>
        queryNormalizzata.includes(aliasNormalizzato)
    );

    const queryContieneTermine =
      queryNormalizzata.includes(termineNormalizzato);

    if (queryContieneAlias || queryContieneTermine) {
      paroleEspansa.add(termineNormalizzato);

      aliasNormalizzati.forEach((aliasNormalizzato) => {
        paroleEspansa.add(aliasNormalizzato);
      });
    }
  }

  return Array.from(paroleEspansa);
}

function calcolaPunteggio(
  strumento: ToolItem,
  paroleCercate: string[],
  queryOriginale: string
): number {
  const titolo = normalizzaTesto(strumento.title);
  const descrizione = normalizzaTesto(strumento.description);
  const categoria = normalizzaTesto(strumento.category);
  const paroleChiave = strumento.keywords.map(normalizzaTesto);
  const queryNormalizzata = normalizzaTesto(queryOriginale);

  let punteggio = 0;

  if (titolo === queryNormalizzata) {
    punteggio += 150;
  }

  if (titolo.includes(queryNormalizzata)) {
    punteggio += 60;
  }

  if (categoria === queryNormalizzata) {
    punteggio += 50;
  }

  for (const parola of paroleCercate) {
    if (titolo === parola) {
      punteggio += 100;
    }

    if (titolo.startsWith(parola)) {
      punteggio += 40;
    }

    if (titolo.includes(parola)) {
      punteggio += 25;
    }

    if (paroleChiave.includes(parola)) {
      punteggio += 20;
    }

    if (
      paroleChiave.some((keyword) =>
        keyword.includes(parola)
      )
    ) {
      punteggio += 12;
    }

    if (categoria.includes(parola)) {
      punteggio += 15;
    }

    if (descrizione.includes(parola)) {
      punteggio += 5;
    }
  }

  if (strumento.featured) {
    punteggio += 1;
  }

  return punteggio;
}

export function cercaStrumenti(
  strumenti: ToolItem[],
  query: string
): ToolItem[] {
  const queryNormalizzata = normalizzaTesto(query);

  if (!queryNormalizzata) {
    return [];
  }

  const paroleCercate = espandiParoleCercate(query);

  return strumenti
    .map((strumento) => ({
      strumento,
      punteggio: calcolaPunteggio(
        strumento,
        paroleCercate,
        query
      ),
    }))
    .filter((risultato) => risultato.punteggio > 0)
    .sort((a, b) => {
      if (b.punteggio !== a.punteggio) {
        return b.punteggio - a.punteggio;
      }

      return a.strumento.title.localeCompare(
        b.strumento.title,
        "it"
      );
    })
    .map((risultato) => risultato.strumento);
}