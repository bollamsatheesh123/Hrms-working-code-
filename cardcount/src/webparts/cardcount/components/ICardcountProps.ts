import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface ICardcountProps {
  context: WebPartContext;
  siteUrl: string;
  listName: string;
}
