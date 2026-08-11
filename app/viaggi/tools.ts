import {
  getFeaturedToolsByCategory,
  getToolsByCategory,
} from "../../lib/catalog";

export const viaggiTools = getToolsByCategory("Viaggi");
export const viaggiFeaturedTools =
  getFeaturedToolsByCategory("Viaggi");