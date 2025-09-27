import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface INewmonthslipsProps {
  description: string;
  context: WebPartContext; // Added context for PnP JS and SharePoint operations
}
