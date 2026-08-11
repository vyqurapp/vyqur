import type { ReactNode } from "react";

type ToolResultsSectionProps = {
  children: ReactNode;
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function ToolResultsSection({
  children,
  eyebrow = "Risultato",
  title,
  description,
}: ToolResultsSectionProps) {
  return (
    <section className="mt-8 rounded-3xl border border-blue-200 bg-blue-50 p-6 sm:p-8">
      <div className="max-w-3xl">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-700">
          {eyebrow}
        </p>

        <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950">
          {title}
        </h2>

        {description && (
          <p className="mt-4 text-lg leading-8 text-slate-800">
            {description}
          </p>
        )}
      </div>

      <div className="mt-8">
        {children}
      </div>
    </section>
  );
}