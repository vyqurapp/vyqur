import type { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export default function ChartCard({
  title,
  description,
  children,
  footer,
}: ChartCardProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <h2 className="text-2xl font-black text-slate-950">
          {title}
        </h2>

        {description && (
          <p className="mt-3 max-w-3xl leading-7 text-slate-800">
            {description}
          </p>
        )}
      </div>

      <div className="mt-8 min-h-64">
        {children}
      </div>

      {footer && (
        <div className="mt-6 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-700">
          {footer}
        </div>
      )}
    </section>
  );
}