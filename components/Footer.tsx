import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-10 text-sm text-slate-700 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-black tracking-[0.18em] text-slate-950">
            VYQUR
          </p>

          <p className="mt-2">
            Strumenti intelligenti per decidere meglio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link
            href="/privacy"
            className="font-bold text-slate-700 transition hover:text-blue-600"
          >
            Privacy Policy
          </Link>

          <Link
            href="/cookie"
            className="font-bold text-slate-700 transition hover:text-blue-600"
          >
            Cookie Policy
          </Link>

          <p>© 2026 Vyqur</p>
        </div>
      </div>
    </footer>
  );
}