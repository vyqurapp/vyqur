export type ToolCategory =
  | "Auto"
  | "Finanza"
  | "Lavoro"
  | "Casa"
  | "Salute"
  | "Viaggi"
  | "Documenti";

export type ToolItem = {
  id: string;
  title: string;
  description: string;
  category: ToolCategory;
  icon: string;
  href: string;
  keywords: string[];
  featured?: boolean;
};

import { autoTools } from "./tool-catalog/auto";
import { finanzaTools } from "./tool-catalog/finanza";
import { lavoroTools } from "./tool-catalog/lavoro";
import { casaTools } from "./tool-catalog/casa";
import { saluteTools } from "./tool-catalog/salute";
import { viaggiTools } from "./tool-catalog/viaggi";
import { documentiTools } from "./tool-catalog/documenti";

export const tools: ToolItem[] = [
  ...autoTools,
  ...finanzaTools,
  ...lavoroTools,
  ...casaTools,
  ...saluteTools,
  ...viaggiTools,
  ...documentiTools,
];