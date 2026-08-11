import type { ReactNode } from "react";

import Card from "../ui/Card";

type ToolFormCardProps = {
  children: ReactNode;
  title?: string;
  description?: string;
};

export default function ToolFormCard({
  children,
  title,
  description,
}: ToolFormCardProps) {
  return (
    <Card padding="large">
      {(title || description) && (
        <div className="mb-8">
          {title && (
            <h2 className="text-2xl font-black text-slate-950">
              {title}
            </h2>
          )}

          {description && (
            <p className="mt-3 max-w-3xl leading-7 text-slate-800">
              {description}
            </p>
          )}
        </div>
      )}

      {children}
    </Card>
  );
}