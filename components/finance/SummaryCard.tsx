type SummaryCardProps = {
  title: string;
  value: string;
  description?: string;
  icon?: string;
  highlighted?: boolean;
};

export default function SummaryCard({
  title,
  value,
  description,
  icon,
  highlighted = false,
}: SummaryCardProps) {
  return (
    <div
      className={`rounded-3xl border p-6 ${
        highlighted
          ? "border-blue-300 bg-blue-50"
          : "border-slate-200 bg-white"
      }`}
    >
      {icon && <p className="text-3xl">{icon}</p>}

      <p className="mt-4 text-sm font-black uppercase tracking-[0.16em] text-slate-700">
        {title}
      </p>

      <p className="mt-3 text-3xl font-black tracking-tight text-slate-950">
        {value}
      </p>

      {description && (
        <p className="mt-3 text-sm leading-6 text-slate-700">
          {description}
        </p>
      )}
    </div>
  );
}