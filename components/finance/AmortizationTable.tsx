export type AmortizationRow = {
  installmentNumber: number;
  payment: number;
  principal: number;
  interest: number;
  remainingBalance: number;
};

type AmortizationTableProps = {
  rows: AmortizationRow[];
  maxRows?: number;
};

export default function AmortizationTable({
  rows,
  maxRows = 12,
}: AmortizationTableProps) {
  const visibleRows = rows.slice(0, maxRows);

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full border-collapse">
        <thead className="bg-slate-50">
          <tr>
            <th className="border-b border-slate-200 px-5 py-4 text-left text-sm font-black text-slate-950">
              Rata
            </th>

            <th className="border-b border-slate-200 px-5 py-4 text-right text-sm font-black text-slate-950">
              Importo
            </th>

            <th className="border-b border-slate-200 px-5 py-4 text-right text-sm font-black text-slate-950">
              Quota capitale
            </th>

            <th className="border-b border-slate-200 px-5 py-4 text-right text-sm font-black text-slate-950">
              Quota interessi
            </th>

            <th className="border-b border-slate-200 px-5 py-4 text-right text-sm font-black text-slate-950">
              Debito residuo
            </th>
          </tr>
        </thead>

        <tbody>
          {visibleRows.map((row) => (
            <tr
              key={row.installmentNumber}
              className="border-b border-slate-100 last:border-b-0"
            >
              <td className="px-5 py-4 font-black text-slate-950">
                {row.installmentNumber}
              </td>

              <td className="px-5 py-4 text-right font-semibold text-slate-800">
                {formatCurrency(row.payment)}
              </td>

              <td className="px-5 py-4 text-right font-semibold text-slate-800">
                {formatCurrency(row.principal)}
              </td>

              <td className="px-5 py-4 text-right font-semibold text-slate-800">
                {formatCurrency(row.interest)}
              </td>

              <td className="px-5 py-4 text-right font-semibold text-slate-800">
                {formatCurrency(row.remainingBalance)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {rows.length > maxRows && (
        <div className="border-t border-slate-200 bg-slate-50 px-5 py-4 text-sm font-bold text-slate-700">
          Visualizzate le prime {maxRows} rate su {rows.length}.
        </div>
      )}
    </div>
  );
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(value);
}