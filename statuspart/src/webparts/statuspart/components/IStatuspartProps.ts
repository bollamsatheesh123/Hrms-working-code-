import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IStatuspartProps {
  description: string;
  context: WebPartContext; // Added to access current user and SPFx services
}
