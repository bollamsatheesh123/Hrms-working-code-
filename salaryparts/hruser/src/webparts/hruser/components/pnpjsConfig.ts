// src/pnpjsConfig.ts
import { spfi } from "@pnp/sp";
import { SPFx } from "@pnp/sp/presets/all";
import { WebPartContext } from "@microsoft/sp-webpart-base";

let _sp: ReturnType<typeof spfi>;

export const initSP = (context: WebPartContext): void => {
  _sp = spfi().using(SPFx(context));
};

export const getSPInstance = () => {
  if (!_sp) {
    throw new Error("PnPjs SPFI not initialized. Call initSP(context) in onInit.");
  }
  return _sp;
};
