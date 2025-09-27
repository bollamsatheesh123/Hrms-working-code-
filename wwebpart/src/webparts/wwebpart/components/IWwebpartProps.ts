import { WebPartContext } from "@microsoft/sp-webpart-base";

// Define your component's props interface
export interface IWwebpartProps {
  Siteurl: string;
  ListName: string;
  context: WebPartContext; // Just use WebPartContext here
}
