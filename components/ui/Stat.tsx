type StatProps = {
  label: string;
  value: string;
  description?: string;
  icon?: string;
  highlighted?: boolean;
  trend?: {
    value: string;
    positive?: boolean;
  };
};

export default function Stat({
  label,
  value,
  description,
  icon,
  highlighted = false,
  trend,
}: StatProps) {
  return (
    <div
      className={`rounded-3xl border p-6 ${
        highlighted
          ? "border-blue-300 bg-blue-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-slate-700">
            {label}
          </p>

          <p className="mt-3 text-3xl font-black tracking-tight text-slate-950">
            {value}
          </p>
        </div>

        {icon && (
          <span className="shrink-0 text-3xl">
            {icon}
          </span>
        )}
      </div>

      {description && (
        <p className="mt-3 text-sm leading-6 text-slate-700">
          {description}
        </p>
      )}

      {trend && (
        <div
          className={`mt-4 inline-flex rounded-full px-3 py-1.5 text-xs font-black ${
            trend.positive === false
              ? "bg-red-50 text-red-700"
              : "bg-emerald-50 text-emerald-700"
          }`}
        >
          {trend.value}
        </div>
      )}
    </div>
  );
}