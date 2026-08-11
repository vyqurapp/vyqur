import {
  getFeaturedToolsByCategory,
  getToolsByCategory,
} from "../../lib/catalog";

export const casaTools = getToolsByCategory("Casa");

export const casaFeaturedTools =
  getFeaturedToolsByCategory("Casa");