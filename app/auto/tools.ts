import {
  getFeaturedToolsByCategory,
  getToolsByCategory,
} from "../../lib/catalog";

export const autoTools = getToolsByCategory("Auto");

export const autoFeaturedTools =
  getFeaturedToolsByCategory("Auto");