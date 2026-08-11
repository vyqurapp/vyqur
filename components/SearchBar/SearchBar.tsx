"use client";

import { useMemo, useRef, useState } from "react";

import { tools } from "../../data/tools";
import { cercaStrumenti } from "../../lib/search";

import SearchDropdown from "./SearchDropdown";
import SearchInput from "./SearchInput";

type SearchBarProps = {
  placeholder?: string;
  maxResults?: number;
};

type RisultatoNavigabile = {
  id: string;
  href: string;
};

export default function SearchBar({
  placeholder = "Cerca uno strumento...",
  maxResults = 8,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState(false);
  const [indiceSelezionato, setIndiceSelezionato] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);

  const risultati = useMemo(() => {
    return cercaStrumenti(tools, query).slice(0, maxResults);
  }, [query, maxResults]);

  const risultatiRaggruppati = useMemo(() => {
    const gruppi = new Map<string, typeof risultati>();

    risultati.forEach((strumento) => {
      const strumentiCategoria =
        gruppi.get(strumento.category) ?? [];

      gruppi.set(strumento.category, [
        ...strumentiCategoria,
        strumento,
      ]);
    });

    return Array.from(gruppi.entries());
  }, [risultati]);

  const risultatiNavigabili = useMemo<
    RisultatoNavigabile[]
  >(() => {
    return risultati.map((strumento) => ({
      id: strumento.id,
      href: strumento.href,
    }));
  }, [risultati]);

  const mostraRisultati =
    focus && query.trim().length > 0;

  const risultatoAttivo =
    risultatiNavigabili[indiceSelezionato];

  function aggiornaQuery(valore: string) {
    setQuery(valore);
    setIndiceSelezionato(0);
  }

  function cancellaRicerca() {
    setQuery("");
    setIndiceSelezionato(0);
    inputRef.current?.focus();
  }

  function chiudiRicerca() {
    setFocus(false);
    setIndiceSelezionato(0);
    inputRef.current?.blur();
  }

  function apriRisultato(href: string) {
    window.location.href = href;
  }

  function gestisciTastiera(
    event: React.KeyboardEvent<HTMLInputElement>
  ) {
    if (!mostraRisultati) {
      if (event.key === "ArrowDown" && query.trim()) {
        setFocus(true);
      }

      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (risultatiNavigabili.length === 0) {
        return;
      }

      setIndiceSelezionato((indiceCorrente) =>
        indiceCorrente >= risultatiNavigabili.length - 1
          ? 0
          : indiceCorrente + 1
      );

      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (risultatiNavigabili.length === 0) {
        return;
      }

      setIndiceSelezionato((indiceCorrente) =>
        indiceCorrente <= 0
          ? risultatiNavigabili.length - 1
          : indiceCorrente - 1
      );

      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();

      const risultatoSelezionato =
        risultatiNavigabili[indiceSelezionato] ??
        risultatiNavigabili[0];

      if (risultatoSelezionato) {
        apriRisultato(risultatoSelezionato.href);
      }

      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      chiudiRicerca();
    }
  }

  return (
    <div className="relative w-full">
      <SearchInput
        inputRef={inputRef}
        query={query}
        placeholder={placeholder}
        expanded={mostraRisultati}
        activeDescendant={
          mostraRisultati && risultatoAttivo
            ? `vyqur-search-result-${risultatoAttivo.id}`
            : undefined
        }
        onChange={aggiornaQuery}
        onFocus={() => {
          setFocus(true);
          setIndiceSelezionato(0);
        }}
        onBlur={() => {
          window.setTimeout(() => {
            setFocus(false);
          }, 180);
        }}
        onKeyDown={gestisciTastiera}
        onClear={cancellaRicerca}
      />

      {mostraRisultati && (
        <SearchDropdown
          groupedTools={risultatiRaggruppati}
          query={query}
          selectedIndex={indiceSelezionato}
          onSelectIndex={setIndiceSelezionato}
          onClear={cancellaRicerca}
        />
      )}
    </div>
  );
}