import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IProductsaleProps {
  Siteurl: string;
  ListName: string;
  context: WebPartContext; // ✅ This must match what you're passing
}
