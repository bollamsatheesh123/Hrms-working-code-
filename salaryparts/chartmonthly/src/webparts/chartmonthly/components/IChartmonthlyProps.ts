import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IChartmonthlyProps {
  description: string;
  context: WebPartContext;   // ⛔ required
}
