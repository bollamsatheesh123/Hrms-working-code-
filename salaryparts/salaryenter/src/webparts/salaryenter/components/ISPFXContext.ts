import { WebPartContext } from "@microsoft/sp-webpart-base";

export interface ISPFXContext {
  absoluteUrl: string;
  spHttpClient: WebPartContext["spHttpClient"];
  pageContext: WebPartContext["pageContext"];
  msGraphClientFactory: WebPartContext["msGraphClientFactory"];
}
