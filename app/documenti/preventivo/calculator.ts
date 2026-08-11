export type QuoteItem = {
  description: string;
  quantity: number;
  unitPrice: number;
};

export type QuoteInput = {
  items: QuoteItem[];
  vatRate: number;
  discountPercent: number;
};

export type QuoteItemResult = QuoteItem & {
  lineTotal: number;
};

export type QuoteResult = {
  items: QuoteItemResult[];
  subtotal: number;
  discountAmount: number;
  taxableAmount: number;
  vatAmount: number;
  total: number;
};

export function calculateQuote({
  items,
  vatRate,
  discountPercent,
}: QuoteInput): QuoteResult {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Inserisci almeno una voce nel preventivo.");
  }

  if (vatRate < 0) {
    throw new Error("L'IVA non può essere negativa.");
  }

  if (discountPercent < 0 || discountPercent > 100) {
    throw new Error("Lo sconto deve essere compreso tra 0 e 100%.");
  }

  const normalizedItems = items.map((item) => {
    if (!item.description.trim()) {
      throw new Error("Ogni voce deve avere una descrizione.");
    }

    if (item.quantity <= 0) {
      throw new Error("La quantità deve essere maggiore di zero.");
    }

    if (item.unitPrice < 0) {
      throw new Error("Il prezzo unitario non può essere negativo.");
    }

    return {
      ...item,
      lineTotal: item.quantity * item.unitPrice,
    };
  });

  const subtotal = normalizedItems.reduce(
    (sum, item) => sum + item.lineTotal,
    0
  );

  const discountAmount = subtotal * (discountPercent / 100);
  const taxableAmount = subtotal - discountAmount;
  const vatAmount = taxableAmount * (vatRate / 100);
  const total = taxableAmount + vatAmount;

  return {
    items: normalizedItems,
    subtotal,
    discountAmount,
    taxableAmount,
    vatAmount,
    total,
  };
}