type ComparisonColumn = {
  key: string;
  label: string;
};

type ComparisonRow = {
  label: string;
  values: Record<string, string | number | boolean>;
};

type ComparisonTableProps = {
  columns: ComparisonColumn[];
  rows: ComparisonRow[];
};

export default function ComparisonTable({
  columns,
  rows,
}: ComparisonTableProps) {
  function renderValue(value: string | number | boolean) {
    if (typeof value === "boolean") {
      return value ? (
        <span className="font-black text-emerald-600">✓</span>
      ) : (
        <span className="font-black text-red-500">—</span>
      );
    }

    return value;
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full border-collapse">
        <thead className="bg-slate-50">
          <tr>
            <th className="border-b border-slate-200 px-5 py-4 text-left text-sm font-black text-slate-950">
              Caratteristica
            </th>

            {columns.map((column) => (
              <th
                key={column.key}
                className="border-b border-slate-200 px-5 py-4 text-center text-sm font-black text-slate-950"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className="border-b border-slate-100 last:border-b-0"
            >
              <td className="px-5 py-4 font-black text-slate-950">
                {row.label}
              </td>

              {columns.map((column) => (
                <td
                  key={`${row.label}-${column.key}`}
                  className="px-5 py-4 text-center font-semibold text-slate-800"
                >
                  {renderValue(row.values[column.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}