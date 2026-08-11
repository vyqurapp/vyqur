type DividerProps = {
  className?: string;
  label?: string;
};

export default function Divider({
  className = "",
  label,
}: DividerProps) {
  if (!label) {
    return (
      <div
        className={`h-px w-full bg-slate-200 ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex items-center gap-4 ${className}`}
      role="separator"
    >
      <div className="h-px flex-1 bg-slate-200" />

      <span className="text-xs font-black uppercase tracking-[0.18em] text-slate-500">
        {label}
      </span>

      <div className="h-px flex-1 bg-slate-200" />
    </div>
  );
}