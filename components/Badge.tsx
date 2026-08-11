import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "blue" | "green" | "amber" | "slate";
};

export default function Badge({
  children,
  variant = "blue",
}: BadgeProps) {
  const styles = {
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    green: "border-emerald-200 bg-emerald-50 text-emerald-700",
    amber: "border-amber-300 bg-amber-50 text-amber-800",
    slate: "border-slate-200 bg-slate-100 text-slate-800",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-black uppercase tracking-wider ${styles[variant]}`}
    >
      {children}
    </span>
  );
}