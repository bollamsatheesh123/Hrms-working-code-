import { SPHttpClient } from '@microsoft/sp-http';

export interface IFilessProps {
  spHttpClient: SPHttpClient;
  siteUrl: string;
}
