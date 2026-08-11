import InputNumber from "../InputNumber";

type PercentageInputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  description?: string;
};

export default function PercentageInput({
  label,
  value,
  onChange,
  placeholder = "Es. 3,5",
  description,
}: PercentageInputProps) {
  return (
    <div>
      <InputNumber
        label={label}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        suffix="%"
      />

      {description && (
        <p className="mt-2 text-sm leading-6 text-slate-700">
          {description}
        </p>
      )}
    </div>
  );
}