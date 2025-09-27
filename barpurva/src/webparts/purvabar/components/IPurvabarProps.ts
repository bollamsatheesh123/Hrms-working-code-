import { SPHttpClient } from '@microsoft/sp-http';

export interface IPurvabarProps {
  siteUrl: string;
  spHttpClient: SPHttpClient;
  // description?: string; // Optional if you want to use description
}
