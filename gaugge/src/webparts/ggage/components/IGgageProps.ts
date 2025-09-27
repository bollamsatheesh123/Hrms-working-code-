import { sp } from "@pnp/sp";

export interface IGgageProps {
  description?: string;   // optional, if you want to keep it
  sp: typeof sp;          // PnPjs sp object to access SharePoint data
}
