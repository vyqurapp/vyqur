import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  variant?: "default" | "soft" | "highlighted" | "dark";
  padding?: "small" | "medium" | "large";
  hover?: boolean;
};

export default function Card({
  children,
  className = "",
  variant = "default",
  padding = "medium",
  hover = false,
}: CardProps) {
  const variants = {
    default:
      "border-slate-200 bg-white text-slate-950",
    soft:
      "border-slate-200 bg-slate-50 text-slate-950",
    highlighted:
      "border-blue-300 bg-blue-50 text-slate-950",
    dark:
      "border-slate-800 bg-slate-950 text-white",
  };

  const paddings = {
    small: "p-4",
    medium: "p-6",
    large: "p-6 sm:p-8",
  };

  const hoverStyle = hover
    ? "transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
    : "";

  return (
    <div
      className={`rounded-3xl border shadow-sm ${variants[variant]} ${paddings[padding]} ${hoverStyle} ${className}`}
    >
      {children}
    </div>
  );
}