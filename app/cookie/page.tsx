import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Informativa sull'uso dei cookie e di altri strumenti di tracciamento su Vyqur.",
  alternates: {
    canonical: "/cookie",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function CookiePage() {
  return (
    <main className="bg-white">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
            Vyqur
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Cookie Policy
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
            Questa pagina spiega cosa sono i cookie e come vengono utilizzati
            su Vyqur nella configurazione attuale del sito.
          </p>

          <p className="mt-4 text-sm font-bold text-slate-600">
            Ultimo aggiornamento: 11 agosto 2026
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-12 text-slate-800">
          <CookieSection title="1. Cosa sono i cookie">
            <p>
              I cookie sono piccoli file di testo che un sito può memorizzare
              sul dispositivo dell'utente durante la navigazione. Possono
              servire, ad esempio, per garantire il funzionamento tecnico del
              sito, ricordare alcune preferenze o, in determinati casi,
              raccogliere informazioni sull'utilizzo del servizio.
            </p>
          </CookieSection>

          <CookieSection title="2. Cookie utilizzati da Vyqur">
            <p>
              Nella configurazione attuale Vyqur non utilizza cookie di
              profilazione, cookie pubblicitari o strumenti di tracciamento
              comportamentale propri.
            </p>

            <p>
              Possono essere presenti cookie o tecnologie strettamente
              necessarie al funzionamento tecnico, alla sicurezza o
              all'erogazione del sito da parte dell'infrastruttura utilizzata.
            </p>
          </CookieSection>

          <CookieSection title="3. Cookie tecnici">
            <p>
              I cookie tecnici sono utilizzati esclusivamente per permettere il
              corretto funzionamento del sito o per fornire una funzionalità
              richiesta dall'utente.
            </p>

            <p>
              Quando sono strettamente necessari, possono essere utilizzati
              senza richiedere un consenso preventivo, fermo restando
              l'obbligo di fornire un'adeguata informativa.
            </p>
          </CookieSection>

          <CookieSection title="4. Cookie di profilazione e pubblicitari">
            <p>
              Vyqur non utilizza attualmente cookie di profilazione o
              pubblicitari.
            </p>

            <p>
              Se in futuro verranno introdotti servizi pubblicitari,
              personalizzazione, analytics non assimilabili ai tecnici o altre
              tecnologie che richiedono consenso, questi strumenti non
              verranno attivati prima che l'utente abbia potuto esprimere la
              propria scelta attraverso un sistema di gestione del consenso.
            </p>
          </CookieSection>

          <CookieSection title="5. Servizi di terze parti">
            <p>
              In futuro Vyqur potrà integrare servizi esterni, ad esempio
              strumenti di analisi, pubblicità, affiliazioni o contenuti
              incorporati. Alcuni di questi servizi potrebbero utilizzare
              cookie o tecnologie simili.
            </p>

            <p>
              Prima dell'attivazione di tali servizi, questa Cookie Policy e la
              Privacy Policy verranno aggiornate indicando le tecnologie
              effettivamente utilizzate e, quando necessario, verrà richiesto
              il consenso dell'utente.
            </p>
          </CookieSection>

          <CookieSection title="6. Gestione dei cookie dal browser">
            <p>
              L'utente può gestire o eliminare i cookie anche attraverso le
              impostazioni del proprio browser. La disattivazione di cookie
              tecnici strettamente necessari potrebbe però impedire il corretto
              funzionamento di alcune parti del sito.
            </p>
          </CookieSection>

          <CookieSection title="7. Titolare e contatti">
            <p>
              Il titolare del trattamento è <strong>Maurizio Ercoli</strong>.
            </p>

            <p>
              Per richieste relative a privacy e cookie è possibile scrivere a{" "}
              <a
                href="mailto:maurizioercoli2014@gmail.com"
                className="font-bold text-blue-600 underline underline-offset-4"
              >
                maurizioercoli2014@gmail.com
              </a>
              .
            </p>
          </CookieSection>

          <CookieSection title="8. Aggiornamenti">
            <p>
              Questa Cookie Policy potrà essere aggiornata quando cambieranno
              le funzionalità del sito o verranno introdotti nuovi servizi e
              strumenti di tracciamento.
            </p>
          </CookieSection>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-6">
            <p className="font-black text-slate-950">
              Situazione attuale di Vyqur
            </p>

            <p className="mt-2 leading-7 text-slate-800">
              Al momento non è necessario mostrare un banner di consenso per
              cookie pubblicitari o di profilazione perché tali strumenti non
              sono attivi. Prima di aggiungere AdSense, analytics o altri
              tracker dovremo implementare la gestione del consenso e
              aggiornare questa pagina.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 border-t border-slate-200 pt-8">
            <Link
              href="/privacy"
              className="font-black text-blue-600 transition hover:text-blue-700"
            >
              Privacy Policy
            </Link>

            <Link
              href="/"
              className="font-black text-blue-600 transition hover:text-blue-700"
            >
              ← Torna alla Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function CookieSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-2xl font-black tracking-tight text-slate-950">
        {title}
      </h2>

      <div className="mt-4 space-y-4 leading-8">{children}</div>
    </section>
  );
}