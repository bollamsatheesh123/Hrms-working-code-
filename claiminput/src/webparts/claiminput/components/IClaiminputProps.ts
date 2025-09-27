import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IClaiminputProps {
  description: string;
  context: WebPartContext;
  spHttpClient: any;
  siteUrl: string;
}
