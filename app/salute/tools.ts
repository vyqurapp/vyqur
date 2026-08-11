import {
  getFeaturedToolsByCategory,
  getToolsByCategory,
} from "../../lib/catalog";

export const saluteTools = getToolsByCategory("Salute");
export const saluteFeaturedTools =
  getFeaturedToolsByCategory("Salute");