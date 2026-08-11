import type { ReactNode } from "react";

import Card from "./Card";

type EmptyStateProps = {
  title: string;
  description: string;
  icon?: string;
  action?: ReactNode;
};

export default function EmptyState({
  title,
  description,
  icon = "📭",
  action,
}: EmptyStateProps) {
  return (
    <Card
      variant="soft"
      padding="large"
      className="text-center"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-6xl">
          {icon}
        </div>

        <h2 className="mt-6 text-3xl font-black text-slate-950">
          {title}
        </h2>

        <p className="mt-4 text-lg leading-8 text-slate-700">
          {description}
        </p>

        {action && (
          <div className="mt-8">
            {action}
          </div>
        )}
      </div>
    </Card>
  );
}