export type CategoryItem = {
  title: string;
  description: string;
  icon: string;
  href: string;
  catalogCategory:
    | "Auto"
    | "Finanza"
    | "Lavoro"
    | "Casa"
    | "Salute"
    | "Viaggi"
    | "Documenti";
};

export const categories: CategoryItem[] = [
  {
    title: "Auto",
    description:
      "Bollo, carburante, assicurazione, finanziamenti e costi di gestione.",
    icon: "🚗",
    href: "/auto",
    catalogCategory: "Auto",
  },
  {
    title: "Finanza",
    description:
      "Investimenti, mutui, prestiti, risparmio e pianificazione finanziaria.",
    icon: "💰",
    href: "/finanza",
    catalogCategory: "Finanza",
  },
  {
    title: "Lavoro",
    description:
      "Stipendio, TFR, pensione, straordinari e costi del lavoro.",
    icon: "💼",
    href: "/lavoro",
    catalogCategory: "Lavoro",
  },
  {
    title: "Casa",
    description:
      "Imposte, spese, consumi, ristrutturazioni e costi domestici.",
    icon: "🏠",
    href: "/casa",
    catalogCategory: "Casa",
  },
  {
    title: "Salute",
    description:
      "BMI, calorie, idratazione, sonno e benessere quotidiano.",
    icon: "❤️",
    href: "/salute",
    catalogCategory: "Salute",
  },
  {
    title: "Viaggi",
    description:
      "Budget, organizzazione, valigia e strumenti utili prima di partire.",
    icon: "✈️",
    href: "/viaggi",
    catalogCategory: "Viaggi",
  },
  {
    title: "Documenti",
    description:
      "Preventivi, ricevute, curriculum e altri documenti pratici.",
    icon: "📄",
    href: "/documenti",
    catalogCategory: "Documenti",
  },
];