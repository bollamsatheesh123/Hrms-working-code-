import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IHelloWorldProps {
  context: WebPartContext;
  Siteurl: string;       // URL of the SharePoint site
  ListName: string;  
}
