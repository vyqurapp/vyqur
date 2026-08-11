import CategoryLayout, {
  CategorySection,
} from "../../components/CategoryLayout";
import FAQ from "../../components/FAQ";
import InfoBox from "../../components/InfoBox";

const strumentiInArrivo = [
  {
    id: "scrivi-email",
    titolo: "Scrivi email",
    descrizione:
      "Genera una bozza di email partendo da destinatario, obiettivo e tono desiderato.",
    icona: "✉️",
  },
  {
    id: "riassumi-testo",
    titolo: "Riassumi testo",
    descrizione:
      "Riduci un testo lungo ai punti essenziali mantenendo le informazioni più importanti.",
    icona: "📝",
  },
  {
    id: "migliora-testo",
    titolo: "Migliora testo",
    descrizione:
      "Riscrivi un testo rendendolo più chiaro, corretto e adatto al tono scelto.",
    icona: "✨",
  },
  {
    id: "genera-lettera",
    titolo: "Genera lettera",
    descrizione:
      "Crea una bozza di lettera formale o personale partendo da poche informazioni.",
    icona: "📄",
  },
];

export default function AiPage() {
  return (
    <CategoryLayout
      category="AI"
      icon="🤖"
      title="Strumenti di intelligenza artificiale per scrivere e rielaborare testi."
      description="Crea email, riassunti e testi migliori partendo da poche informazioni e mantenendo sempre il controllo sul risultato."
      toolCount={0}
      popularLinks={[]}
    >
      <CategorySection
        eyebrow="In arrivo"
        title="Gli strumenti AI che stiamo preparando"
        description="Partiamo da funzioni semplici e utili, evitando strumenti troppo simili tra loro."
        white
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {strumentiInArrivo.map((strumento) => (
            <article
              key={strumento.id}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
            >
              <p className="text-4xl">{strumento.icona}</p>

              <p className="mt-5 text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                In arrivo
              </p>

              <h2 className="mt-3 text-2xl font-black text-slate-950">
                {strumento.titolo}
              </h2>

              <p className="mt-3 leading-7 text-slate-800">
                {strumento.descrizione}
              </p>
            </article>
          ))}
        </div>
      </CategorySection>

      <CategorySection
        eyebrow="Metodo Vyqur"
        title="AI utile, ma sempre sotto il tuo controllo"
        description="Gli strumenti generano bozze da rivedere: l'obiettivo è velocizzare il lavoro, non sostituire il giudizio dell'utente."
        white
      >
        <div className="grid gap-6 md:grid-cols-3">
          <InfoBox title="Parti da poche informazioni" icon="⚡">
            <p>
              Inserisci obiettivo, contesto e tono e lascia che lo strumento
              prepari una prima bozza.
            </p>
          </InfoBox>

          <InfoBox title="Modifica il risultato" icon="✏️">
            <p>
              Il testo generato resta una base: puoi copiarlo, adattarlo e
              personalizzarlo prima di usarlo.
            </p>
          </InfoBox>

          <InfoBox title="Niente risposte inventate" icon="🧠">
            <p>
              Quando mancano informazioni importanti, gli strumenti dovrebbero
              evitare di presentare dettagli non forniti come fatti certi.
            </p>
          </InfoBox>
        </div>
      </CategorySection>

      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <FAQ
            title="Domande frequenti sulla sezione AI"
            items={[
              {
                question: "I testi generati sono pronti da inviare?",
                answer:
                  "Vanno sempre riletti. Lo strumento produce una bozza che può richiedere modifiche in base al contesto reale.",
              },
              {
                question: "Posso scegliere il tono?",
                answer:
                  "Sì. Gli strumenti saranno progettati per permettere di scegliere, quando utile, un tono professionale, semplice, cordiale o più diretto.",
              },
              {
                question: "I dati inseriti vengono usati per inventare informazioni?",
                answer:
                  "No. Il comportamento previsto è usare solo il contesto fornito e segnalare quando mancano dettagli importanti.",
              },
            ]}
          />
        </div>
      </section>
    </CategoryLayout>
  );
}