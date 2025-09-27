import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IHruserProps {
  context: WebPartContext;
  description: string;
  listUrl: string;
}
