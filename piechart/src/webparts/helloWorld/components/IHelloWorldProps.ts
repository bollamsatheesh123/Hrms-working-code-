// import { WebPartContext } from "@microsoft/sp-webpart-base";

// export interface IHelloWorldProps {
//   Siteurl:string;
//   ListName:string;
  
//   context: WebPartContext;

// }


// IHelloWorldProps.ts
import { WebPartContext } from '@microsoft/sp-webpart-base';

export interface IHelloWorldProps {

  
  description: string;
  ListName: string;
  context: WebPartContext;
}
