import {
  getFeaturedToolsByCategory,
  getToolsByCategory,
} from "../../lib/catalog";

export const financeTools = getToolsByCategory("Finanza");

export const financeFeaturedTools =
  getFeaturedToolsByCategory("Finanza");