import {
  tools,
  type ToolCategory,
  type ToolItem,
} from "../data/tools";

export function getAllTools(): ToolItem[] {
  return [...tools];
}

export function getFeaturedTools(
  limit?: number
): ToolItem[] {
  const featuredTools = tools.filter(
    (tool) => tool.featured
  );

  return typeof limit === "number"
    ? featuredTools.slice(0, limit)
    : featuredTools;
}

export function getToolsByCategory(
  category: ToolCategory
): ToolItem[] {
  return tools.filter(
    (tool) => tool.category === category
  );
}

export function getFeaturedToolsByCategory(
  category: ToolCategory,
  limit?: number
): ToolItem[] {
  const featuredTools = tools.filter(
    (tool) =>
      tool.category === category &&
      tool.featured
  );

  return typeof limit === "number"
    ? featuredTools.slice(0, limit)
    : featuredTools;
}

export function getToolById(
  id: string
): ToolItem | undefined {
  return tools.find((tool) => tool.id === id);
}

export function getToolByHref(
  href: string
): ToolItem | undefined {
  return tools.find((tool) => tool.href === href);
}

export function getCategories(): ToolCategory[] {
  return Array.from(
    new Set(
      tools.map((tool) => tool.category)
    )
  );
}

export function getToolCountByCategory(
  category: ToolCategory
): number {
  return tools.filter(
    (tool) => tool.category === category
  ).length;
}

export function getRelatedTools(
  currentToolId: string,
  limit = 3
): ToolItem[] {
  const currentTool = getToolById(currentToolId);

  if (!currentTool) {
    return [];
  }

  return tools
    .filter(
      (tool) =>
        tool.id !== currentTool.id &&
        tool.category === currentTool.category
    )
    .slice(0, limit);
}
export function getCategoryStats() {
  return getCategories().map((category) => ({
    category,
    count: getToolCountByCategory(category),
    featured: getFeaturedToolsByCategory(category, 3),
  }));
}