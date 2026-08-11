import type { ToolItem } from "../../data/tools";
import SearchResult from "./SearchResult";

type SearchGroupProps = {
  category: string;
  tools: ToolItem[];
  query: string;
  startIndex: number;
  selectedIndex: number;
  onSelectIndex: (index: number) => void;
  withTopBorder?: boolean;
};

export default function SearchGroup({
  category,
  tools,
  query,
  startIndex,
  selectedIndex,
  onSelectIndex,
  withTopBorder = false,
}: SearchGroupProps) {
  return (
    <section
      className={
        withTopBorder
          ? "mt-2 border-t border-slate-200 pt-2"
          : ""
      }
    >
      <div className="flex items-center justify-between px-4 pb-2 pt-3">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
          {category}
        </p>

        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-black text-slate-700">
          {tools.length}
        </span>
      </div>

      <div className="space-y-1">
        {tools.map((tool, localIndex) => {
          const globalIndex = startIndex + localIndex;

          return (
            <SearchResult
              key={tool.id}
              tool={tool}
              query={query}
              selected={globalIndex === selectedIndex}
              onMouseEnter={() => onSelectIndex(globalIndex)}
            />
          );
        })}
      </div>
    </section>
  );
}