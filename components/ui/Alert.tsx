import type { ReactNode } from "react";

type AlertProps = {
  title: string;
  children: ReactNode;
  icon?: string;
  variant?: "info" | "success" | "warning" | "danger";
};

export default function Alert({
  title,
  children,
  icon,
  variant = "info",
}: AlertProps) {
  const styles = {
    info: {
      container: "border-blue-200 bg-blue-50",
      title: "text-blue-900",
      text: "text-blue-900",
    },
    success: {
      container: "border-emerald-200 bg-emerald-50",
      title: "text-emerald-900",
      text: "text-emerald-900",
    },
    warning: {
      container: "border-amber-300 bg-amber-50",
      title: "text-amber-950",
      text: "text-amber-950",
    },
    danger: {
      container: "border-red-200 bg-red-50",
      title: "text-red-900",
      text: "text-red-900",
    },
  };

  const selectedStyle = styles[variant];

  return (
    <div
      className={`rounded-3xl border p-6 ${selectedStyle.container}`}
      role={variant === "danger" ? "alert" : undefined}
    >
      <div className="flex items-start gap-4">
        {icon && (
          <span className="shrink-0 text-2xl">
            {icon}
          </span>
        )}

        <div>
          <h2
            className={`text-lg font-black ${selectedStyle.title}`}
          >
            {title}
          </h2>

          <div
            className={`mt-2 leading-7 ${selectedStyle.text}`}
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}