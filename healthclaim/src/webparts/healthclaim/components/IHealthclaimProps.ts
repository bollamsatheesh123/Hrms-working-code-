import { SPHttpClient } from '@microsoft/sp-http';

export interface IHealthclaimProps {
  description: string;
  siteUrl: string;
  spHttpClient: SPHttpClient;

  // ✅ new fields
  medicalReport?: string; // image (url/base64)
  remarks?: string;       // text
  approver?: string;      // person (name/email)
}
