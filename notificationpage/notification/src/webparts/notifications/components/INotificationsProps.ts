import { SPHttpClient } from '@microsoft/sp-http';

export interface INotificationsProps {
  spHttpClient: SPHttpClient;
  siteUrl: string;
}
