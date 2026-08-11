type CheckboxProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
};

export default function Checkbox({
  label,
  checked,
  onChange,
  description,
}: CheckboxProps) {
  return (
    <label className="flex cursor-pointer items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:bg-blue-50">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-5 w-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
      />

      <div>
        <p className="font-black text-slate-950">
          {label}
        </p>

        {description && (
          <p className="mt-1 text-sm text-slate-700">
            {description}
          </p>
        )}
      </div>
    </label>
  );
}