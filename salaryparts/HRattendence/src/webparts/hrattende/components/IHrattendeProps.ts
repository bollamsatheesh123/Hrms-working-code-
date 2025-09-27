import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IHrattendeProps {
  description: string;
  context: WebPartContext; // 👈 add this
}
