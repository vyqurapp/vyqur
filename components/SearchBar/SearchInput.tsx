import type {
  ChangeEvent,
  FocusEvent,
  KeyboardEvent,
  RefObject,
} from "react";

type SearchInputProps = {
  inputRef: RefObject<HTMLInputElement | null>;
  query: string;
  placeholder: string;
  expanded: boolean;
  activeDescendant?: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  onClear: () => void;
};

export default function SearchInput({
  inputRef,
  query,
  placeholder,
  expanded,
  activeDescendant,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  onClear,
}: SearchInputProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onChange(event.target.value);
  }

  function handleFocus(_event: FocusEvent<HTMLInputElement>) {
    onFocus();
  }

  function handleBlur(_event: FocusEvent<HTMLInputElement>) {
    onBlur();
  }

  return (
    <div className="flex items-center rounded-2xl border border-slate-300 bg-white p-2 shadow-xl shadow-slate-200/60 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
      <span className="px-3 text-xl">🔍</span>

      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={handleChange}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        autoComplete="off"
        aria-label="Cerca uno strumento"
        aria-expanded={expanded}
        aria-controls="vyqur-search-results"
        aria-activedescendant={activeDescendant}
        className="w-full bg-transparent px-2 py-3 text-base font-semibold text-slate-950 outline-none placeholder:text-slate-500"
      />

      {query && (
        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={onClear}
          className="rounded-xl px-3 py-2 font-black text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
          aria-label="Cancella ricerca"
        >
          ×
        </button>
      )}
    </div>
  );
}