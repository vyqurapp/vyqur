type HighlightProps = {
  text: string;
  query: string;
};

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Highlight({
  text,
  query,
}: HighlightProps) {
  const cleanQuery = query.trim();

  if (!cleanQuery) {
    return text;
  }

  const normalizedText = normalizeText(text);
  const normalizedQuery = normalizeText(cleanQuery);
  const index = normalizedText.indexOf(normalizedQuery);

  if (index === -1) {
    return text;
  }

  const before = text.slice(0, index);
  const match = text.slice(index, index + cleanQuery.length);
  const after = text.slice(index + cleanQuery.length);

  return (
    <>
      {before}

      <mark className="rounded bg-blue-100 px-0.5 text-blue-800">
        {match}
      </mark>

      {after}
    </>
  );
}