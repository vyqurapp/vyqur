import Link from "next/link";

type ToolCardProps = {
  title: string;
  description: string;
  icon: string;
  href: string;
  category?: string;
};

export default function ToolCard({
  title,
  description,
  icon,
  href,
  category,
}: ToolCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
    >
      <p className="text-4xl">{icon}</p>

      {category && (
        <p className="mt-5 text-xs font-black uppercase tracking-wider text-blue-600">
          {category}
        </p>
      )}

      <h3 className="mt-3 text-xl font-black text-slate-950">
        {title}
      </h3>

      <p className="mt-3 leading-7 text-slate-800">
        {description}
      </p>

      <p className="mt-6 text-sm font-black text-blue-600 transition group-hover:translate-x-1">
        Apri strumento →
      </p>
    </Link>
  );
}