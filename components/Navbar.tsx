import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-black tracking-[0.22em] text-blue-600"
        >
          VYQUR
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-bold text-slate-950 md:flex">
          <Link href="/auto" className="transition hover:text-blue-600">
            Auto
          </Link>

          <Link href="/finanza" className="transition hover:text-blue-600">
            Finanza
          </Link>

          <Link href="/lavoro" className="transition hover:text-blue-600">
            Lavoro
          </Link>

          <Link href="/casa" className="transition hover:text-blue-600">
            Casa
          </Link>
        </nav>

        <Link
          href="/#categorie"
          className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-black text-white transition hover:bg-blue-700"
        >
          Esplora
        </Link>
      </div>
    </header>
  );
}