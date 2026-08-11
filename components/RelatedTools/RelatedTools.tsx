import ToolCard from "../ToolCard";
import ToolGrid from "../ToolGrid";

import { getRelatedTools } from "../../lib/catalog";

type RelatedToolsProps = {
  currentToolId: string;
  title?: string;
  description?: string;
  limit?: number;
};

export default function RelatedTools({
  currentToolId,
  title = "Ti potrebbero interessare anche",
  description = "Altri strumenti collegati che possono aiutarti ad approfondire il risultato.",
  limit = 3,
}: RelatedToolsProps) {
  const relatedTools = getRelatedTools(currentToolId, limit);

  if (relatedTools.length === 0) {
    return null;
  }

  const columns =
    relatedTools.length === 1
      ? 2
      : relatedTools.length === 2
        ? 2
        : 3;

  const wrapperClass =
    relatedTools.length === 1
      ? "mx-auto max-w-sm"
      : relatedTools.length === 2
        ? "mx-auto max-w-4xl"
        : "";

  return (
    <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="max-w-3xl">
        <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
          Strumenti correlati
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          {title}
        </h2>

        <p className="mt-4 text-lg leading-8 text-slate-800">
          {description}
        </p>
      </div>

      <div className={`mt-8 ${wrapperClass}`}>
        <ToolGrid columns={columns}>
          {relatedTools.map((tool) => (
            <ToolCard
              key={tool.id}
              title={tool.title}
              description={tool.description}
              icon={tool.icon}
              href={tool.href}
              category={tool.category}
            />
          ))}
        </ToolGrid>
      </div>
    </section>
  );
}