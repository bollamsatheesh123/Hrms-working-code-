import { IDocumentItem } from './Mainsalarys';
import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IMainsalarysProps {
  description: string;
  items: IDocumentItem[];
  spContext: WebPartContext; // Required for PnP JS context
}
