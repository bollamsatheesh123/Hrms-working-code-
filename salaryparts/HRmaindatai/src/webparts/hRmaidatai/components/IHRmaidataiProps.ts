import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IHRmaidataiProps {
  description: string;
  context: WebPartContext;
  instanceId: string; // Unique per web part instance
}
