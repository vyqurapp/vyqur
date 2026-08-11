import Button from "../Button";

type ToolActionsProps = {
  onCalculate: () => void;
  onReset: () => void;
  calculateLabel?: string;
  resetLabel?: string;
};

export default function ToolActions({
  onCalculate,
  onReset,
  calculateLabel = "Calcola",
  resetLabel = "Reset",
}: ToolActionsProps) {
  return (
    <div className="mt-8 grid gap-3 sm:grid-cols-2">
      <Button onClick={onCalculate} larghezzaCompleta>
        {calculateLabel}
      </Button>

      <Button
        onClick={onReset}
        variante="secondario"
        larghezzaCompleta
      >
        {resetLabel}
      </Button>
    </div>
  );
}