type PriceCardProps = {
  title: string;
  price: string;
  subtitle?: string;
  badge?: string;
  highlighted?: boolean;
};

export default function PriceCard({
  title,
  price,
  subtitle,
  badge,
  highlighted = false,
}: PriceCardProps) {
  return (
    <div
      className={`rounded-3xl border p-6 shadow-sm ${
        highlighted
          ? "border-blue-400 bg-blue-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-wider text-slate-700">
            {title}
          </p>

          <p className="mt-3 text-4xl font-black tracking-tight text-slate-950">
            {price}
          </p>

          {subtitle && (
            <p className="mt-2 text-sm font-semibold text-slate-800">
              {subtitle}
            </p>
          )}
        </div>

        {badge && (
          <span className="rounded-full border border-blue-200 bg-white px-3 py-1.5 text-xs font-black uppercase tracking-wider text-blue-700">
            {badge}
          </span>
        )}
      </div>
    </div>
  );
}