import type { ReactNode } from "react";

type InfoBoxProps = {
  title: string;
  children: ReactNode;
  icon?: string;
  variant?: "info" | "warning" | "success";
};

export default function InfoBox({
  title,
  children,
  icon,
  variant = "info",
}: InfoBoxProps) {
  const styles = {
    info: "border-blue-200 bg-blue-50",
    warning: "border-amber-300 bg-amber-50",
    success: "border-emerald-200 bg-emerald-50",
  };

  return (
    <section className={`rounded-3xl border p-6 sm:p-8 ${styles[variant]}`}>
      <h2 className="text-xl font-black text-slate-950">
        {icon && <span className="mr-2">{icon}</span>}
        {title}
      </h2>

      <div className="mt-3 leading-7 text-slate-800">
        {children}
      </div>
    </section>
  );
}