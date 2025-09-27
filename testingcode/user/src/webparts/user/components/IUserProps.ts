import { SPHttpClient } from "@microsoft/sp-http";

export interface IUserProps {
  spHttpClient: SPHttpClient;
  siteUrl: string;
}
