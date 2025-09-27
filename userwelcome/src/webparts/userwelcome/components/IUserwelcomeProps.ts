import { SPHttpClient } from '@microsoft/sp-http';

export interface IUserwelcomeProps {
  spHttpClient: SPHttpClient;
  siteUrl: string;
}
