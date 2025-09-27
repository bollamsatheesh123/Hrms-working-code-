import { sp } from "@pnp/sp";

export interface IGpendingProps {
  description?: string;   // optional if you want to keep it
  sp: typeof sp;          // PnPjs sp object for SharePoint data access
}
