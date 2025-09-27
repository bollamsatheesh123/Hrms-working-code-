// //import { sp } from '@pnp/sp';
// import { sp } from '@pnp/sp';
// import { WebPartContext } from '@microsoft/sp-webpart-base';

// // This function ensures the correct setup for the SharePoint context
// export const getSP = (context: WebPartContext) => {
//   // Set up the PnP with the WebPart context
//   sp.setup({
//     spfxContext: context
//   });

//   return sp; // Return the configured `sp` object
// };



import { sp } from "@pnp/sp/presets/all";
import { WebPartContext } from '@microsoft/sp-webpart-base';

export const getSP = (context: WebPartContext) => {
  // Setting up PnP with WebPart context
  sp.setup({
    spfxContext: context
  });

  return sp; // Return the configured sp object
};
