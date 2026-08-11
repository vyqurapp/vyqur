type FAQItem = {
  question: string;
  answer: string;
};

type FAQProps = {
  title?: string;
  items: FAQItem[];
};

export default function FAQ({
  title = "Domande frequenti",
  items,
}: FAQProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="text-2xl font-black text-slate-950">
        {title}
      </h2>

      <div className="mt-6 divide-y divide-slate-200">
        {items.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-slate-950">
              <span>{item.question}</span>

              <span className="text-xl text-blue-600 transition group-open:rotate-45">
                +
              </span>
            </summary>

            <p className="mt-4 max-w-3xl leading-7 text-slate-800">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}