import {
  getFeaturedToolsByCategory,
  getToolsByCategory,
} from "../../lib/catalog";

export const lavoroTools = getToolsByCategory("Lavoro");

export const lavoroFeaturedTools =
  getFeaturedToolsByCategory("Lavoro");