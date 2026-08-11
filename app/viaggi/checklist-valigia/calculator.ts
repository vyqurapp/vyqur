export type TripType = "citta" | "mare" | "montagna" | "lavoro";
export type Season = "caldo" | "mite" | "freddo";

export type PackingInput = {
  days: number;
  tripType: TripType;
  season: Season;
  laundryAvailable: boolean;
  formalEvent: boolean;
};

export type PackingSection = {
  title: string;
  icon: string;
  items: string[];
};

export type PackingResult = {
  sections: PackingSection[];
  totalItems: number;
};

function qty(value: number, max: number) {
  return Math.max(1, Math.min(Math.ceil(value), max));
}

export function generatePackingChecklist({
  days,
  tripType,
  season,
  laundryAvailable,
  formalEvent,
}: PackingInput): PackingResult {
  if (!Number.isFinite(days) || days <= 0 || days > 60) {
    throw new Error("Inserisci una durata compresa tra 1 e 60 giorni.");
  }

  const effectiveDays =
    laundryAvailable && days > 5 ? Math.min(days, 5) : days;

  const sections: PackingSection[] = [
    {
      title: "Documenti e indispensabili",
      icon: "📄",
      items: [
        "Documento d'identità / passaporto",
        "Tessera sanitaria",
        "Carte di pagamento e un po' di contanti",
        "Prenotazioni e biglietti",
        "Telefono",
        "Caricabatterie",
        "Power bank",
      ],
    },
    {
      title: "Abbigliamento",
      icon: "👕",
      items: [
        `${qty(effectiveDays + 1, 8)} cambi di biancheria`,
        `${qty(effectiveDays + 1, 8)} paia di calze`,
        `${qty(effectiveDays / 2 + 1, 6)} maglie / t-shirt`,
        `${qty(effectiveDays / 3 + 1, 4)} pantaloni / gonne / pantaloncini`,
        "Pigiama",
        "Scarpe comode",
      ],
    },
    {
      title: "Igiene personale",
      icon: "🧴",
      items: [
        "Spazzolino e dentifricio",
        "Deodorante",
        "Shampoo / docciaschiuma",
        "Pettine o spazzola",
        "Prodotti personali abituali",
      ],
    },
  ];

  if (season === "caldo") {
    sections.push({
      title: "Clima caldo",
      icon: "☀️",
      items: [
        "Occhiali da sole",
        "Cappello",
        "Crema solare",
        "Borraccia",
        "Abbigliamento leggero",
      ],
    });
  } else if (season === "mite") {
    sections.push({
      title: "Clima variabile",
      icon: "🌤️",
      items: ["Felpa o maglia leggera", "Giacca leggera", "Ombrello compatto"],
    });
  } else {
    sections.push({
      title: "Clima freddo",
      icon: "❄️",
      items: ["Giacca pesante", "Maglione", "Sciarpa", "Guanti", "Cappello caldo"],
    });
  }

  if (tripType === "mare") {
    sections.push({
      title: "Mare",
      icon: "🏖️",
      items: ["Costume", "Telo mare", "Ciabatte", "Borsa mare", "Maschera / occhialini se servono"],
    });
  } else if (tripType === "montagna") {
    sections.push({
      title: "Montagna",
      icon: "⛰️",
      items: ["Scarpe adatte ai sentieri", "Zaino giornaliero", "Borraccia", "K-way / guscio antipioggia", "Calze tecniche"],
    });
  } else if (tripType === "lavoro") {
    sections.push({
      title: "Lavoro",
      icon: "💼",
      items: ["Computer / tablet", "Caricatore del computer", "Cuffie", "Materiale di lavoro", "Eventuale adattatore / hub"],
    });
  }

  if (formalEvent) {
    sections.push({
      title: "Occasione elegante",
      icon: "✨",
      items: ["Completo / abito elegante", "Scarpe eleganti", "Accessori coordinati"],
    });
  }

  if (laundryAvailable && days > 5) {
    sections.push({
      title: "Lavaggio disponibile",
      icon: "🧺",
      items: ["Sacchetto per biancheria sporca", "Detersivo da viaggio se necessario"],
    });
  }

  return {
    sections,
    totalItems: sections.reduce((sum, section) => sum + section.items.length, 0),
  };
}