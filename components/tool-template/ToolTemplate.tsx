import type { ReactNode } from "react";

import Badge from "../Badge";
import Breadcrumb from "../Breadcrumb";
import FAQ from "../FAQ";
import ToolLayout from "../ToolLayout";
import RelatedTools from "../RelatedTools/RelatedTools";

type ToolTemplateProps = {
  category: string;
  categoryHref: string;
  icon: string;
  title: string;
  description: string;
  currentToolId: string;
  badge?: string;
  secondaryBadge?: string;
  children: ReactNode;
  faqItems?: {
    question: string;
    answer: string;
  }[];
};

export default function ToolTemplate({
  category,
  categoryHref,
  icon,
  title,
  description,
  currentToolId,
  badge,
  secondaryBadge,
  children,
  faqItems = [],
}: ToolTemplateProps) {
  return (
    <ToolLayout
      category={category}
      categoryHref={categoryHref}
      icon={icon}
      title={title}
      description={description}
    >
      <div className="mb-8">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: category, href: categoryHref },
            { label: title },
          ]}
        />
      </div>

      {(badge || secondaryBadge) && (
        <div className="mb-6 flex flex-wrap gap-3">
          {badge && <Badge>{badge}</Badge>}

          {secondaryBadge && (
            <Badge variant="slate">
              {secondaryBadge}
            </Badge>
          )}
        </div>
      )}

      {children}

      {faqItems.length > 0 && (
        <div className="mt-8">
          <FAQ items={faqItems} />
        </div>
      )}

      <RelatedTools currentToolId={currentToolId} />
    </ToolLayout>
  );
}