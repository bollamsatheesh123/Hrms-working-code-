import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface IHealthclaiminputProps {
  context: WebPartContext;  // Use the real SPFx context
  description?: string;      // optional
}
