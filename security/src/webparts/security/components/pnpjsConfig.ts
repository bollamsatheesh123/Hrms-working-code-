import { spfi } from "@pnp/sp";
import { SPFx } from "@pnp/sp"; // ✅ Corrected import
import { WebPartContext } from "@microsoft/sp-webpart-base";

let _sp: ReturnType<typeof spfi> | null = null;

/**
 * Initialize PnPjs with SPFx context
 */
export const setupSP = (context: WebPartContext): void => {
  _sp = spfi().using(SPFx(context));
};

/**
 * Get the initialized SP object
 */
export const getSP = () => {
  if (!_sp) {
    throw new Error("PnPjs not initialized. Call setupSP(context) first.");
  }
  return _sp;
};
