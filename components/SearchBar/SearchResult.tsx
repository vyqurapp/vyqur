import Link from "next/link";

import type { ToolItem } from "../../data/tools";
import Highlight from "./Highlight";

type SearchResultProps = {
  tool: ToolItem;
  query: string;
  selected: boolean;
  onMouseEnter: () => void;
};

export default function SearchResult({
  tool,
  query,
  selected,
  onMouseEnter,
}: SearchResultProps) {
  return (
    <Link
      id={`vyqur-search-result-${tool.id}`}
      role="option"
      aria-selected={selected}
      href={tool.href}
      onMouseEnter={onMouseEnter}
      className={`flex items-start gap-4 rounded-2xl p-4 transition ${
        selected
          ? "bg-blue-50 ring-1 ring-blue-200"
          : "hover:bg-slate-50"
      }`}
    >
      <span className="text-3xl">{tool.icon}</span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-black text-slate-950">
            <Highlight text={tool.title} query={query} />
          </p>

          {selected && (
            <span className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-black text-slate-600">
              Invio ↵
            </span>
          )}
        </div>

        <p className="mt-1 text-sm leading-6 text-slate-700">
          <Highlight text={tool.description} query={query} />
        </p>
      </div>
    </Link>
  );
}