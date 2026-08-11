import type { ToolItem } from "../../data/tools";
import SearchGroup from "./SearchGroup";

type GroupedTools = [string, ToolItem[]];

type SearchDropdownProps = {
  groupedTools: GroupedTools[];
  query: string;
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  onClear: () => void;
};

export default function SearchDropdown({
  groupedTools,
  query,
  selectedIndex,
  onSelectIndex,
  onClear,
}: SearchDropdownProps) {
  const totalResults = groupedTools.reduce(
    (total, [, tools]) => total + tools.length,
    0
  );

  let startIndex = 0;

  return (
    <div
      id="vyqur-search-results"
      role="listbox"
      className="absolute left-0 right-0 z-50 mt-3 max-h-[34rem] overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
    >
      {totalResults > 0 ? (
        <>
          <div className="p-2">
            {groupedTools.map(
              ([category, tools], groupIndex) => {
                const currentStartIndex = startIndex;
                startIndex += tools.length;

                return (
                  <SearchGroup
                    key={category}
                    category={category}
                    tools={tools}
                    query={query}
                    startIndex={currentStartIndex}
                    selectedIndex={selectedIndex}
                    onSelectIndex={onSelectIndex}
                    withTopBorder={groupIndex > 0}
                  />
                );
              }
            )}
          </div>

          <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-600">
            <span>↑ ↓ per scegliere</span>
            <span>Invio per aprire</span>
            <span>Esc per chiudere</span>
          </div>
        </>
      ) : (
        <div className="p-6 text-center">
          <p className="font-black text-slate-950">
            Nessuno strumento trovato
          </p>

          <p className="mt-2 text-sm text-slate-700">
            Prova con parole come bollo, carburante,
            assicurazione o finanziamento.
          </p>

          <button
            type="button"
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClear}
            className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-sm font-black text-white transition hover:bg-blue-700"
          >
            Cancella ricerca
          </button>
        </div>
      )}
    </div>
  );
}