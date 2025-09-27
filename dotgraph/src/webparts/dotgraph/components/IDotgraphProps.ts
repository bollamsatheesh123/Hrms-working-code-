// IDotgraphProps.ts
import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IDotgraphProps {
  Siteurl: string;
  ListName: string;
  context: WebPartContext;
}
