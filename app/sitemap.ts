import type { MetadataRoute } from "next";

import { categories } from "../data/categories";
import { tools } from "../data/tools";

const BASE_URL = "https://vyqur.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const categoryPages: MetadataRoute.Sitemap = categories.map(
    (category) => ({
      url: `${BASE_URL}${category.href}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }),
  );

  const toolPages: MetadataRoute.Sitemap = tools.map((tool) => ({
    url: `${BASE_URL}${tool.href}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: tool.featured ? 0.8 : 0.7,
  }));

  return [
    {
      url: BASE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...categoryPages,
    ...toolPages,
  ];
}