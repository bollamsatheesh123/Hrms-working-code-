import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IHRentryempProps {
  context: WebPartContext;
  absoluteUrl: string; // ✅ added
}
