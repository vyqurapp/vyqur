type InputNumberProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  suffix?: string;
};

export default function InputNumber({
  label,
  value,
  onChange,
  placeholder = "",
  suffix,
}: InputNumberProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-black text-slate-950">
        {label}
      </label>

      <div className="flex overflow-hidden rounded-2xl border border-slate-300 bg-white transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-4 text-lg font-semibold text-slate-950 outline-none placeholder:text-slate-400"
        />

        {suffix && (
          <div className="flex items-center border-l border-slate-300 bg-slate-100 px-4 font-black text-slate-700">
            {suffix}
          </div>
        )}
      </div>
    </div>
  );
}