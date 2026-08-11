import InputNumber from "../InputNumber";

type CurrencyInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  description?: string;
};

export default function CurrencyInput({
  label,
  value,
  onChange,
  placeholder = "Es. 100.000",
  description,
}: CurrencyInputProps) {
  return (
    <div>
      <InputNumber
        label={label}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        suffix="€"
      />

      {description && (
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {description}
        </p>
      )}
    </div>
  );
}