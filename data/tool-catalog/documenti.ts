import type { ToolItem } from "../tools";

export const documentiTools: ToolItem[] = [
  {
    id: "preventivo",
    title: "Generatore preventivo",
    description:
      "Crea un preventivo ordinato con cliente, voci, quantità, prezzi, IVA, sconto, totale e note.",
    category: "Documenti",
    icon: "🧾",
    href: "/documenti/preventivo",
    featured: true,
    keywords: [
      "preventivo",
      "generatore preventivo",
      "preventivo lavoro",
      "preventivo professionista",
      "cliente",
      "iva",
      "sconto",
      "totale",
      "documenti",
    ],
  },
  {
    id: "ricevuta",
    title: "Ricevuta semplice",
    description:
      "Compila una ricevuta ordinata con soggetti, importo, causale, data e metodo di pagamento.",
    category: "Documenti",
    icon: "💶",
    href: "/documenti/ricevuta",
    featured: true,
    keywords: [
      "ricevuta",
      "ricevuta semplice",
      "ricevuta pagamento",
      "importo",
      "causale",
      "metodo di pagamento",
      "documenti",
    ],
  },
  {
    id: "curriculum-base",
    title: "Curriculum base",
    description:
      "Organizza dati personali, esperienze, formazione, competenze e lingue in un CV semplice e stampabile.",
    category: "Documenti",
    icon: "📋",
    href: "/documenti/curriculum-base",
    featured: true,
    keywords: [
      "curriculum",
      "cv",
      "curriculum vitae",
      "curriculum base",
      "esperienze lavorative",
      "formazione",
      "competenze",
      "lingue",
      "documenti",
    ],
  },
  {
    id: "dimissioni",
    title: "Lettera di dimissioni",
    description:
      "Prepara una lettera ordinata di accompagnamento alle dimissioni, pronta da rileggere e stampare.",
    category: "Documenti",
    icon: "📄",
    href: "/documenti/dimissioni",
    featured: true,
    keywords: [
      "dimissioni",
      "lettera dimissioni",
      "comunicazione dimissioni",
      "ultimo giorno di lavoro",
      "preavviso",
      "datore di lavoro",
      "documenti",
    ],
  },
];