import Link from "next/link";
import type { ReactNode } from "react";

type ToolLayoutProps = {
  category: string;
  categoryHref: string;
  title: string;
  description: string;
  icon?: string;
  children: ReactNode;
};

export default function ToolLayout({
  category,
  categoryHref,
  title,
  description,
  icon,
  children,
}: ToolLayoutProps) {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12 text-slate-950">
      <div className="mx-auto max-w-4xl">
        <Link
          href={categoryHref}
          className="text-sm font-black text-blue-600 transition hover:text-blue-700"
        >
          ← Torna a {category}
        </Link>

        <header className="mt-7 max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
            {category}
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            {icon && <span className="mr-2">{icon}</span>}
            {title}
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-800">
            {description}
          </p>
        </header>

        <div className="mt-10">{children}</div>
      </div>
    </main>
  );
}