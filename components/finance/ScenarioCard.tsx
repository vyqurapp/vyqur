type ScenarioCardProps = {
  title: string;
  subtitle?: string;
  value: string;
  badge?: string;
  highlighted?: boolean;
  children?: React.ReactNode;
};

export default function ScenarioCard({
  title,
  subtitle,
  value,
  badge,
  highlighted = false,
  children,
}: ScenarioCardProps) {
  return (
    <div
      className={`rounded-3xl border p-6 transition ${
        highlighted
          ? "border-blue-400 bg-blue-50 shadow-lg"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-blue-600">
            {title}
          </p>

          {subtitle && (
            <p className="mt-1 text-sm text-slate-600">
              {subtitle}
            </p>
          )}
        </div>

        {badge && (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-700">
            {badge}
          </span>
        )}
      </div>

      <p className="mt-6 text-4xl font-black tracking-tight text-slate-950">
        {value}
      </p>

      {children && (
        <div className="mt-6 border-t border-slate-200 pt-5">
          {children}
        </div>
      )}
    </div>
  );
}