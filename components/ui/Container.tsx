import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  size?: "small" | "medium" | "large" | "full";
};

export default function Container({
  children,
  className = "",
  size = "large",
}: ContainerProps) {
  const sizes = {
    small: "max-w-3xl",
    medium: "max-w-5xl",
    large: "max-w-7xl",
    full: "max-w-none",
  };

  return (
    <div
      className={`mx-auto w-full px-6 ${sizes[size]} ${className}`}
    >
      {children}
    </div>
  );
}