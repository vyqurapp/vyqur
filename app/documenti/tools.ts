import {
  getFeaturedToolsByCategory,
  getToolsByCategory,
} from "../../lib/catalog";

export const documentiTools = getToolsByCategory("Documenti");
export const documentiFeaturedTools =
  getFeaturedToolsByCategory("Documenti");