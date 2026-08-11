import type { ReactNode } from "react";

import Container from "./Container";

type SectionProps = {
  children: ReactNode;
  className?: string;
  background?: "transparent" | "white" | "slate" | "blue";
  spacing?: "small" | "medium" | "large";
};

export default function Section({
  children,
  className = "",
  background = "transparent",
  spacing = "large",
}: SectionProps) {
  const backgrounds = {
    transparent: "",
    white: "bg-white border-y border-slate-200",
    slate: "bg-slate-50",
    blue: "bg-blue-50",
  };

  const spacings = {
    small: "py-10",
    medium: "py-16",
    large: "py-20",
  };

  return (
    <section
      className={`${backgrounds[background]} ${spacings[spacing]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}