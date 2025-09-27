import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IPresentationsProps {
  description: string;
  context: WebPartContext; // Add SPFx context to props
}
