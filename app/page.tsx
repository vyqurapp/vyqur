import type { Metadata } from "next";
import Link from "next/link";

import SearchBar from "../components/SearchBar";
import ToolCard from "../components/ToolCard";

import { categories } from "../data/categories";
import { getCategoryStats, getFeaturedTools } from "../lib/catalog";

export const metadata: Metadata = {
  title: "Strumenti intelligenti per la vita quotidiana",
  description:
    "Scopri calcolatori, simulatori e strumenti pratici per auto, finanza, lavoro, casa, salute, viaggi e documenti.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Vyqur | Strumenti intelligenti per la vita quotidiana",
    description:
      "Calcolatori, simulatori e strumenti pratici per capire meglio costi, scelte e opportunità.",
    url: "/",
    type: "website",
  },
};

export default function Home() {
  const strumentiInEvidenza = getFeaturedTools(4);
  const statisticheCategorie = getCategoryStats();

  return (
    <main>
      <section className="relative overflow-visible bg-gradient-to-b from-blue-50 to-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center sm:py-32">
          <p className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">
            Strumenti intelligenti per la vita quotidiana
          </p>

          <h1 className="mt-7 max-w-5xl text-5xl font-black tracking-tight text-slate-950 sm:text-7xl">
            Trova lo strumento giusto.
            <span className="block text-blue-600">
              Prendi decisioni migliori.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-800">
            Vyqur raccoglie calcolatori, simulatori, guide e strumenti
            intelligenti per aiutarti a capire meglio costi, scelte e
            opportunità.
          </p>

          <div className="relative z-50 mt-10 w-full max-w-2xl">
            <SearchBar
              placeholder="Cerca uno strumento..."
              maxResults={8}
            />
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3 text-sm font-bold text-slate-700">
            <span>Più cercati:</span>

            <Link
              href="/auto/carburante"
              className="transition hover:text-blue-600"
            >
              Carburante
            </Link>

            <span>•</span>

            <Link
              href="/auto/bollo"
              className="transition hover:text-blue-600"
            >
              Bollo
            </Link>

            <span>•</span>

            <Link
              href="/finanza/mutuo"
              className="transition hover:text-blue-600"
            >
              Mutuo
            </Link>

            <span>•</span>

            <Link
              href="/finanza/interesse-composto"
              className="transition hover:text-blue-600"
            >
              Interesse composto
            </Link>
          </div>
        </div>
      </section>

      <section
        id="categorie"
        className="relative z-0 bg-slate-950"
      >
        <div className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
              Categorie
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight text-white">
              Tutto organizzato per argomento
            </h2>

            <p className="mt-4 text-lg leading-8 text-white">
              Entra nella categoria che ti interessa e trova subito gli strumenti
              collegati.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((categoria) => {
              const stats = statisticheCategorie.find(
                (item) => item.category === categoria.catalogCategory,
              );

              return (
                <Link
                  key={categoria.href}
                  href={categoria.href}
                  className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
                >
                  <p className="text-4xl">{categoria.icon}</p>

                  <h3 className="mt-5 text-2xl font-black text-slate-950">
                    {categoria.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-800">
                    {categoria.description}
                  </p>

                  <p className="mt-5 text-sm font-bold text-slate-600">
                    {stats?.count ?? 0} strumenti disponibili
                  </p>

                  <p className="mt-6 text-sm font-black text-blue-600 transition group-hover:translate-x-1">
                    Esplora categoria →
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
              In evidenza
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight text-slate-950">
              Gli strumenti da provare subito
            </h2>

            <p className="mt-4 text-lg leading-8 text-slate-800">
              Questa sezione viene aggiornata automaticamente dal catalogo
              centrale di Vyqur.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {strumentiInEvidenza.map((strumento) => (
              <ToolCard
                key={strumento.id}
                title={strumento.title}
                description={strumento.description}
                icon={strumento.icon}
                href={strumento.href}
                category={strumento.category}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">
              Come funziona
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight">
              Non soltanto risultati. Anche spiegazioni.
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-slate-300">
              Ogni strumento è progettato per mostrarti il risultato e aiutarti
              a capire cosa significa nella pratica.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              "Scegli una categoria o cerca uno strumento",
              "Inserisci i dati richiesti",
              "Ottieni il risultato e capisci cosa significa",
            ].map((passaggio, indice) => (
              <div
                key={passaggio}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 font-black text-white">
                  {indice + 1}
                </span>

                <p className="font-bold text-white">{passaggio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}