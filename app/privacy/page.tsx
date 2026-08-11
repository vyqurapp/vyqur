import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Informativa sulla privacy di Vyqur e sul trattamento dei dati personali.",
  alternates: {
    canonical: "/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PrivacyPage() {
  return (
    <main className="bg-white">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-600">
            Vyqur
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">
            Questa informativa descrive come vengono trattati i dati personali
            degli utenti che visitano Vyqur.
          </p>

          <p className="mt-4 text-sm font-bold text-slate-600">
            Ultimo aggiornamento: 11 agosto 2026
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16">
        <div className="space-y-12 text-slate-800">
          <PrivacySection title="1. Titolare del trattamento">
            <p>
              Il titolare del trattamento dei dati personali è{" "}
              <strong>Maurizio Ercoli</strong>.
            </p>

            <p>
              Per richieste relative alla privacy è possibile scrivere a:{" "}
              <a
                href="mailto:maurizioercoli2014@gmail.com"
                className="font-bold text-blue-600 underline underline-offset-4"
              >
                maurizioercoli2014@gmail.com
              </a>
              .
            </p>
          </PrivacySection>

          <PrivacySection title="2. Quali dati possono essere trattati">
            <p>
              Durante la normale navigazione, i sistemi informatici e i servizi
              tecnici utilizzati per rendere disponibile il sito possono
              trattare alcuni dati tecnici, come indirizzo IP, tipo di browser,
              dispositivo, data e ora della richiesta e informazioni necessarie
              al funzionamento e alla sicurezza del servizio.
            </p>

            <p>
              Se l'utente contatta Vyqur tramite email, possono inoltre essere
              trattati i dati forniti volontariamente nel messaggio, come nome,
              indirizzo email e contenuto della richiesta.
            </p>
          </PrivacySection>

          <PrivacySection title="3. Finalità del trattamento">
            <p>I dati possono essere trattati per:</p>

            <ul className="list-disc space-y-2 pl-6">
              <li>rendere disponibile e far funzionare correttamente il sito;</li>
              <li>garantire sicurezza, prevenzione di abusi e risoluzione di errori;</li>
              <li>rispondere alle richieste inviate volontariamente dagli utenti;</li>
              <li>adempiere a eventuali obblighi previsti dalla legge.</li>
            </ul>
          </PrivacySection>

          <PrivacySection title="4. Base giuridica">
            <p>
              Il trattamento dei dati tecnici strettamente necessari al
              funzionamento e alla sicurezza del sito può essere basato sulla
              necessità di erogare il servizio richiesto dall'utente e, ove
              applicabile, sul legittimo interesse del titolare a mantenere il
              sito sicuro e funzionante.
            </p>

            <p>
              I dati inviati volontariamente tramite email vengono trattati per
              rispondere alla richiesta dell'utente. Eventuali trattamenti
              ulteriori saranno effettuati soltanto quando esiste una base
              giuridica adeguata.
            </p>
          </PrivacySection>

          <PrivacySection title="5. Cookie e tecnologie di tracciamento">
            <p>
              Nella configurazione attuale Vyqur non utilizza cookie di
              profilazione, pubblicità personalizzata o strumenti di analisi
              comportamentale propri.
            </p>

            <p>
              In futuro potranno essere introdotti servizi di analisi,
              pubblicità o altre tecnologie di terze parti. In tal caso questa
              informativa e, quando necessario, il sistema di gestione del
              consenso verranno aggiornati prima della loro attivazione.
            </p>
          </PrivacySection>

          <PrivacySection title="6. Destinatari dei dati">
            <p>
              I dati possono essere trattati da fornitori tecnici strettamente
              necessari al funzionamento del sito, ad esempio servizi di
              hosting, infrastruttura e sicurezza, nei limiti delle rispettive
              funzioni.
            </p>

            <p>
              I dati non vengono venduti a terzi. Possono essere comunicati ad
              autorità o soggetti competenti quando ciò sia richiesto dalla
              legge.
            </p>
          </PrivacySection>

          <PrivacySection title="7. Trasferimenti verso Paesi extra SEE">
            <p>
              Alcuni fornitori tecnici eventualmente utilizzati per il
              funzionamento del sito potrebbero trattare dati anche al di fuori
              dello Spazio Economico Europeo. Quando applicabile, tali
              trasferimenti dovranno avvenire sulla base degli strumenti
              previsti dalla normativa europea sulla protezione dei dati.
            </p>
          </PrivacySection>

          <PrivacySection title="8. Periodo di conservazione">
            <p>
              I dati vengono conservati per il tempo strettamente necessario
              alle finalità per cui sono stati raccolti e, quando necessario,
              per il periodo richiesto da obblighi di legge o esigenze di
              sicurezza.
            </p>

            <p>
              Le comunicazioni inviate volontariamente dagli utenti vengono
              conservate per il tempo necessario a gestire la richiesta e gli
              eventuali rapporti conseguenti.
            </p>
          </PrivacySection>

          <PrivacySection title="9. Diritti dell'utente">
            <p>
              Nei casi previsti dal Regolamento (UE) 2016/679, l'interessato può
              esercitare i propri diritti, tra cui accesso ai dati, rettifica,
              cancellazione, limitazione del trattamento, opposizione e, quando
              applicabile, portabilità dei dati.
            </p>

            <p>
              Le richieste possono essere inviate a{" "}
              <a
                href="mailto:maurizioercoli2014@gmail.com"
                className="font-bold text-blue-600 underline underline-offset-4"
              >
                maurizioercoli2014@gmail.com
              </a>
              .
            </p>

            <p>
              L'interessato ha inoltre il diritto di proporre reclamo al
              Garante per la protezione dei dati personali secondo le modalità
              previste dalla normativa vigente.
            </p>
          </PrivacySection>

          <PrivacySection title="10. Modifiche a questa informativa">
            <p>
              Questa Privacy Policy può essere aggiornata quando cambiano le
              funzionalità di Vyqur, i servizi utilizzati o gli obblighi
              normativi. La versione pubblicata su questa pagina è quella
              applicabile al momento della consultazione.
            </p>
          </PrivacySection>

          <div className="rounded-3xl border border-blue-200 bg-blue-50 p-6">
            <p className="font-black text-slate-950">
              Nota prima della pubblicazione
            </p>

            <p className="mt-2 leading-7 text-slate-800">
              Questa informativa descrive la configurazione attuale di Vyqur.
              Prima di attivare analytics, banner pubblicitari, affiliazioni con
              tracciamento o altri servizi di terze parti, la Privacy Policy e
              l'eventuale gestione dei cookie dovranno essere aggiornate.
            </p>
          </div>

          <div className="border-t border-slate-200 pt-8">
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

function PrivacySection({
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