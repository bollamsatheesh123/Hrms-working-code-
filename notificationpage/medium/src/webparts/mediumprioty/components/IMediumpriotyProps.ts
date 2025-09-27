import { SPHttpClient } from '@microsoft/sp-http';

export interface IMediumpriotyProps {
  description: string;
  spHttpClient: SPHttpClient;
  siteUrl: string;
}
