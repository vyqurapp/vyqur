import Link from "next/link";
import type { ReactNode } from "react";

import SearchBar from "./SearchBar";
import SectionTitle from "./SectionTitle";

type CategoryLayoutProps = {
  category: string;
  title: string;
  description: string;
  icon: string;
  toolCount: number;
  popularLinks?: {
    label: string;
    href: string;
  }[];
  children: ReactNode;
};

export default function CategoryLayout({
  category,
  title,
  description,
  icon,
  toolCount,
  popularLinks = [],
  children,
}: CategoryLayoutProps) {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="relative z-20 border-b border-slate-200 bg-white">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl" />

        <div className="mx-auto max-w-7xl px-6 py-20 sm:py-24">
          <Link
            href="/"
            className="text-sm font-black text-blue-600 transition hover:text-blue-700"
          >
            ← Torna alla Home
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
                {category}
              </p>

              <h1 className="mt-3 max-w-4xl text-5xl font-black tracking-tight text-slate-950 sm:text-6xl">
                <span className="mr-3">{icon}</span>
                {title}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-800">
                {description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm font-black">
                <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-blue-700">
                  {toolCount} strumenti disponibili
                </span>

                <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-slate-800">
                  Risultati immediati
                </span>

                <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-slate-800">
                  Spiegazioni Vyqur
                </span>
              </div>
            </div>

            <div className="relative z-50 rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-xl shadow-slate-200/60">
              <p className="mb-4 text-sm font-black uppercase tracking-[0.18em] text-blue-600">
                Cerca uno strumento
              </p>

              <SearchBar
                placeholder={`Es. strumenti ${category.toLowerCase()}...`}
                maxResults={8}
              />

              {popularLinks.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3 text-sm font-bold text-slate-700">
                  <span>Più cercati:</span>

                  {popularLinks.map((link, index) => (
                    <span
                      key={link.href}
                      className="flex items-center gap-3"
                    >
                      {index > 0 && <span>•</span>}

                      <Link
                        href={link.href}
                        className="transition hover:text-blue-600"
                      >
                        {link.label}
                      </Link>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {children}
    </main>
  );
}

export function CategorySection({
  eyebrow,
  title,
  description,
  children,
  white = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  white?: boolean;
}) {
  return (
    <section
      className={
        white
          ? "border-y border-slate-200 bg-white"
          : ""
      }
    >
      <div className="mx-auto max-w-7xl px-6 py-20">
        <SectionTitle
          eyebrow={eyebrow}
          title={title}
          description={description}
        />

        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}