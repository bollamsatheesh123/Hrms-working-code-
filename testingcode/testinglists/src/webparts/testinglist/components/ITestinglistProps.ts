import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface ITestinglistProps {
  description?: string;
  context: WebPartContext;  // Ensure this is included
}
