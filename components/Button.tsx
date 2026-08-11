import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variante?: "primario" | "secondario" | "pericolo";
  larghezzaCompleta?: boolean;
};

export default function Button({
  children,
  variante = "primario",
  larghezzaCompleta = false,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const stileBase =
    "rounded-2xl px-6 py-4 text-base font-black transition focus:outline-none focus:ring-4 disabled:cursor-not-allowed disabled:opacity-50";

  const stiliVariante = {
    primario:
      "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-200",
    secondario:
      "border border-slate-300 bg-white text-slate-950 hover:bg-slate-100 focus:ring-slate-200",
    pericolo:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-200",
  };

  return (
    <button
      type={type}
      className={`${stileBase} ${stiliVariante[variante]} ${
        larghezzaCompleta ? "w-full" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}