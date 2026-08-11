type ResultCardProps = {
  icon?: string;
  title: string;
  value: string;
  description?: string;
  highlighted?: boolean;
};

export default function ResultCard({
  icon,
  title,
  value,
  description,
  highlighted = false,
}: ResultCardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        highlighted
          ? "border-blue-300 bg-blue-50"
          : "border-slate-200 bg-white"
      }`}
    >
      {icon && <p className="text-2xl">{icon}</p>}

      <p className="mt-3 text-sm font-black text-slate-800">
        {title}
      </p>

      <p className="mt-2 text-2xl font-black text-slate-950">
        {value}
      </p>

      {description && (
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {description}
        </p>
      )}
    </div>
  );
}