import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IImagebgProps {
  description: string;
  context: WebPartContext; // 👈 Used for sp.setup
}
